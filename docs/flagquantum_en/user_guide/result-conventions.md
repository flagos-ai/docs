# Result conventions

Qubit labels, basis states, statevector indices, probability entries, sample columns and count keys follow one convention across FlagQuantum. Reading a result with the wrong convention is the most common source of "wrong answer" reports, so check the rules below before comparing against another framework.

## Qubit 0 is the most-significant bit

An `n`-qubit basis state is written as `|q_0 q_1 ... q_{n-1}>`. Qubit 0 is on the left with the largest binary weight and qubit `n-1` is on the right with the smallest; this is the big-endian qubit convention. For three qubits, `|100>` means qubit 0 is 1 and qubits 1 and 2 are 0. A circuit starts in `|000>` unless an input state is supplied.

The zero-based statevector index of a basis state is

```
k = sum over q of b_q * 2**(n-1-q)
```

so for three qubits `k = 4*b0 + 2*b1 + b2`:

| Basis state | q0 | q1 | q2 | Index |
|---|---|---|---|---|
| `000` | 0 | 0 | 0 | 0 |
| `001` | 0 | 0 | 1 | 1 |
| `010` | 0 | 1 | 0 | 2 |
| `011` | 0 | 1 | 1 | 3 |
| `100` | 1 | 0 | 0 | 4 |
| `101` | 1 | 0 | 1 | 5 |
| `110` | 1 | 1 | 0 | 6 |
| `111` | 1 | 1 | 1 | 7 |

`int(bitstring, 2)` converts a full-register bitstring to its index and `format(index, "0nb")` converts back while keeping leading zeros. This convention describes qubit significance in numerical representations; it says nothing about byte order, the visual placement of wires in a diagram, or the argument roles of a controlled operation.

## Amplitudes and probabilities share indices

If `psi[k]` is a statevector amplitude then `p[k] = |psi[k]|**2` is the computational-basis probability at the same index. Amplitudes are complex and carry phase; probabilities are real and non-negative. Two states can share probabilities while differing in phase, so a probability match does not establish state equality.

## Result shapes and batch entries

With batch size `B`, `n` circuit qubits, `m` selected measurement qubits and `S` shots:

| Result | Shape or container | Interpretation |
|---|---|---|
| `result.statevector()` | `(B, 2**n)` | Complex amplitudes of the full register, when the execution path exposes them |
| Full `result.probabilities` | `(B, 2**n)` | Exact computational-basis probabilities in full-register order |
| Selected `result.probabilities` | `(B, 2**m)` | Marginal probabilities in the requested qubit order |
| A computational-basis sample record's `.value` | `(B, S, m)` | One bit per requested qubit for each shot |
| `result.counts` | a list of `B` dictionaries | One outcome-frequency dictionary per batch entry |

A single circuit keeps `B=1`, so the batch dimension is still present: `result.probabilities[0]` is one probability vector and the `[0]` selects the first batch entry, not qubit 0. Request an output before reading it; a statevector may be unavailable on some execution targets even when measurements are available.

## Selected qubits define their own output order

When a measurement selects a subset of qubits, the first qubit in the request is the most-significant bit **of that output**, and the selected labels need not be consecutive or ascending. Probabilities, samples and counts for one request therefore share the same ordering, and comparing them against a full-register result requires reindexing.

## Exact probabilities and shot counts differ

A probability output is exact for the simulated state, while a sample or count output is a finite-shot estimate. A Bell state has exact probabilities `[0.5, 0, 0, 0.5]`, but the counts from a finite number of shots vary from run to run, and the variation shrinks as shots grow. A missing count key means that outcome did not occur in the sampled shots, not that its probability is zero.

## Common interpretation errors

- Reading `x(0)` as the rightmost bit: for two qubits, `x(0)` on the zero state occupies index **2** and `x(1)` occupies index **1**.
- Treating the leading dimension of a probability tensor as a qubit axis instead of the batch axis.
- Calling `result.probabilities` when a method is expected, or calling `result.statevector` when a property is expected: `result.statevector()` is a method, `result.probabilities` is a property, and `result.expectation()` is a method.
