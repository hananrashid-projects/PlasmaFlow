import { describe, expect, it } from "vitest";
import {
  constants,
  dataset,
  recoveryEffects,
  evaporationEffects,
  calculatePrediction,
  defaultInputs,
  models,
  predictionTimes,
  targets,
} from "@/lib/mock-data";

describe("Scientific project rules", () => {
  it("uses a fixed initial water volume of 500 mL", () => {
    expect(constants.volume).toBe(500);
  });
  it("contains 54 runs across 18 conditions with three replicates each", () => {
    expect(dataset).toHaveLength(54);
    const conditions = new Set(dataset.map((run) => run.condition));
    expect(conditions.size).toBe(18);
    for (const condition of conditions)
      expect(
        dataset.filter((run) => run.condition === condition).map((run) => run.replicate),
      ).toEqual([1, 2, 3]);
  });
  it("uses exactly the tested temperatures", () => {
    expect([...new Set(dataset.map((run) => run.temperature))]).toEqual([65, 70, 75]);
  });
  it("uses exactly the tested run times", () => {
    expect([...new Set(dataset.map((run) => run.time))]).toEqual([60, 90, 120]);
  });
  it("uses paired plasma OFF and ON states", () => {
    expect([...new Set(dataset.map((run) => run.plasma))]).toEqual(["OFF", "ON"]);
  });
  it("uses leave-one-condition-out validation", () => {
    expect(constants.validation).toBe("leave-one-condition-out");
  });
  it.each([
    [65, [10.69, 4.38, 5.52]],
    [70, [8.23, 3.72, 6.58]],
    [75, [10.66, 2.78, 3.25]],
  ])("preserves supplied recovery effects at %s °C", (temperature, values) => {
    expect(recoveryEffects[constants.temperatures.indexOf(Number(temperature))]).toEqual(values);
  });
  it.each([
    [65, [0.912, 0.249, 0.237]],
    [70, [0.701, 0.213, 0.278]],
    [75, [0.91, 0.157, 0.141]],
  ])("preserves supplied evaporation effects at %s °C", (temperature, values) => {
    expect(evaporationEffects[constants.temperatures.indexOf(Number(temperature))]).toEqual(values);
  });
  it("rejects temperatures and times outside the tested grid", () => {
    expect(() => calculatePrediction({ ...defaultInputs, temperature: 80 })).toThrow();
    expect(() => calculatePrediction({ ...defaultInputs, temperature: 60 })).toThrow();
    expect(() => calculatePrediction({ ...defaultInputs, time: 30 })).toThrow();
    expect(() => calculatePrediction({ ...defaultInputs, time: 150 })).toThrow();
  });
  it("keeps mass and rate consistent with recovery and time", () => {
    const result = calculatePrediction(defaultInputs);
    expect(result.mass).toBeCloseTo(result.recovery * 5);
    expect(result.rate).toBeCloseTo(result.mass / 90);
  });
  it("changes predictions with model and operating inputs", () => {
    const standard = calculatePrediction(defaultInputs);
    for (const model of models.filter((model) => model !== "XGBoost"))
      expect(calculatePrediction({ ...defaultInputs, model }).recovery).not.toBe(standard.recovery);
    expect(calculatePrediction({ ...defaultInputs, plasma: false }).recovery).toBeLessThan(
      standard.recovery,
    );
    expect(calculatePrediction({ ...defaultInputs, temperature: 75 }).recovery).toBeGreaterThan(
      standard.recovery,
    );
    expect(calculatePrediction({ ...defaultInputs, time: 120 }).recovery).toBeGreaterThan(
      standard.recovery,
    );
  });
  it("offers all seven requested prediction models", () => {
    expect(models).toEqual([
      "Mean baseline",
      "Linear regression",
      "Quadratic response surface",
      "Gaussian Process Regression",
      "RBF Support Vector Regression",
      "XGBoost",
      "Random Forest",
      "Physics Model"
    ]);
  });
  it("offers the measured process, energy, and water-quality output targets", () => {
    expect(targets.map((target) => target.label)).toEqual([
      "Condensate mass (g)",
      "Recovery (%)",
      "Evaporation rate (g/min)",
      "Latent heat of vaporization (kJ/kg)",
      "Total theoretical energy (kJ)",
      "Theoretical power (W)",
      "Theoretical energy from bath (kWh)",
      "Energy consumed from plasma (kWh)",
      "Electrical power (W)",
      "Total energy from bath and plasma (kWh)",
      "Specific energy consumption (kWh/kg)",
      "pH",
      "ORP (mV)",
      "Conductivity (mS/cm)",
      "Surface tension (mN/m)",
    ]);
  });
  it("offers run times every five minutes from 60 through 120", () => {
    expect(predictionTimes).toEqual([60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110, 115, 120]);
  });
  it("interpolates the plasma effect for a five-minute interval", () => {
    const result = calculatePrediction({ ...defaultInputs, temperature: 65, time: 65 });
    expect(result.recovery).toBeCloseTo(34.388333);
  });
  it("uses the editable water volume in condensate mass", () => {
    const result = calculatePrediction({ ...defaultInputs, volume: 250 });
    expect(result.mass).toBeCloseTo(result.recovery * 2.5);
  });
  it("includes the additional measured operating inputs", () => {
    expect(defaultInputs).toMatchObject({
      duty: 50,
      frequency: 0,
      replicate: 1,
      gap: 5,
      vacuum: 20.79,
      roomTemperature: 21,
      heatCapacity: 4.18,
    });
  });
});
