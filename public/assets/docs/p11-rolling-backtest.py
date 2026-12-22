"""P11. Compare weekly forecasts at a fixed origin and expose future-data leakage."""

from statistics import mean


DEMAND = [
    20, 20, 25, 25,
    21, 21, 26, 26,
    22, 22, 27, 27,
    24, 24, 29, 29,
    27, 27, 32, 32,
    31, 31, 36, 36,
    33, 33, 38, 38,
    36, 36, 41, 41,
]
SEASON = 4  # The mock series uses four-week blocks.
MAX_HORIZON = 4
MIN_HISTORY = 12


def naive(history, horizon):
    return [history[-1]] * horizon


def seasonal_naive(history, horizon):
    recent_season = history[-SEASON:]
    return [recent_season[step % SEASON] for step in range(horizon)]


def forecast_cases(series):
    for origin in range(MIN_HISTORY - 1, len(series) - MAX_HORIZON):
        history = series[:origin + 1]
        latest = naive(history, MAX_HORIZON)
        seasonal = seasonal_naive(history, MAX_HORIZON)
        for step in range(1, MAX_HORIZON + 1):
            target = origin + step
            # This comparator deliberately leaks for step > 1.
            observed_before_target = series[target - 1]
            predictions = latest[step - 1], seasonal[step - 1], observed_before_target
            yield origin, step, series[target], predictions


def main():
    errors = {step: [[], [], []] for step in range(1, MAX_HORIZON + 1)}
    for origin, step, actual, predictions in forecast_cases(DEMAND):
        for column, prediction in zip(errors[step], predictions):
            column.append(abs(actual - prediction))
        if origin == 11 and step == 2:
            latest, _, leaked = predictions
            print(f"Week {origin + 1}, forecast week {origin + step + 1}")
            print(f"  Last known={latest}, prior-week actual={leaked}, target actual={actual}")

    print("\nHorizon  Origins  Naive MAE  Seasonal naive MAE  Leaked lag-1 MAE")
    for step, columns in errors.items():
        latest, seasonal, leaked = map(mean, columns)
        print(f"{step:>7}  {len(columns[0]):>7}  {latest:>9.2f}  {seasonal:>18.2f}  {leaked:>16.2f}")


if __name__ == "__main__":
    main()
