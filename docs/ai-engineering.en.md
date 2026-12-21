# Six hands-on AI engineering labs

Unzip the archive and open a terminal in the folder containing this file. Use Python 3.11 or later. If your system uses `python` for Python 3, replace `python3` in the commands below.

All six labs run offline without a GPU or an API key. The `-S` flag keeps the examples on the Python standard library and skips the optional scikit-learn and tiktoken comparisons.

For each lab, predict the result and write your own version of the main function before reading the example. Run the example, change **one** input, then run it again. Record the command, the original and new input values, both measurements and one question to explore next. To open a related lesson in AI Learning Hub, press **Ctrl+K** and enter its lesson ID.

## 1. How does the learning rate affect convergence? · AE0108

```bash
python3 -S gradient-descent.py 0.15 0.5 1 1.1 > loss.csv
python3 -S AE0108/optimizers.py
```

Start with the loss L(w) = w² and weight w = 4. Derive the update rule for w and compare the values in `loss.csv` with the chart on the website. At η = 0.5 the weight reaches zero after one step. At η = 1 it changes sign with every step and the loss stays at 16. Use the factor (1 − 2η) to explain both outcomes. The second script uses the two-variable Rosenbrock function. Experiment to find a suitable learning rate for it.

## 2. Can linear regression beat a constant prediction? · AE0202

```bash
python3 -S AE0202/linear_regression.py
```

The script generates 100 points from y = 3x + 7 with random noise (seed = 42). Train on the first 80 points. Compute the mean of y over those 80 points and use it as a constant prediction for the remaining 20. Compare the mean absolute error (MAE) of both predictors on the same 20 test points.

## 3. Does tokenization preserve Vietnamese text? · AE1001

```bash
python3 -S AE1001/main.py
```

Add “Cú La Bàn học máy.” to `test_sentences` in `demo_encode_decode`. Compare the UTF-8 byte count with the token count and check `decode(encode(s)) == s`. Add another sentence with similar diacritics to the training data and measure again.

## 4. What error does MCP return for a missing required field? · AE1306

```bash
python3 -S AE1306/main.py
python3 -S -m unittest discover -s AE1306/tests -v
```

Read `test_missing_capabilities_are_not_inferred`. Send a valid `tools/list` request and save the response. Copy the request, remove `io.modelcontextprotocol/clientCapabilities` from `params._meta`, then send the modified request. Compare the responses and check for error code `-32602` on the second call. The example simulates the protocol version used in this lesson locally.

## 5. When does an agent stop calling tools? · AE1401

```bash
python3 -S AE1401/main.py
python3 -S -m unittest discover -s AE1401/tests -v
```

The scripted agent calls tools five times and returns `138.0`. Change `max_turns=10` to `max_turns=3` and run it again. Count the tool calls and check whether the agent stops with `budget exhausted`. Write a test for the three-turn limit. Restore the original setting before rerunning the test suite.

## 6. Choose a deployment configuration · AE1701

```bash
python3 -S AE1701/main.py
```

Record the daily cost and 99th percentile time to first token (TTFT p99). In the first call to `simulate`, keep the load fixed and change only `sla_ttft_ms` from 200 to 150. Run the script again and compare costs for configurations with TTFT p99 under 150 milliseconds. The prices and latencies are illustrative.

## Source and license

The six AE folders contain code and tests from [AI Engineering from Scratch](https://github.com/rohitg00/ai-engineering-from-scratch/tree/33726353c8f555baa3bc2800ae3e5a920983af5a), © 2026 Rohit Ghumare, under the MIT license included in `LICENSE`. AI Learning Hub added the exercises, instructions and `gradient-descent.py`.
