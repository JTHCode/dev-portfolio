---
title: "Data Structure Benchmarking"
slug: "data-structure-benchmarking"
plate: 6
order: 5
draft: false
featured: false

summary: "Two Python research projects that measure how data structures behave at scale: a lab that benchmarks six structures up to a million keys, and a Streamlit app that compares a standard trie with a compressed trie."
role: "Solo developer"
year: 2025
status: "Archived"
type: "Personal"

stack:
  - Python
  - pandas
  - NumPy
  - Matplotlib
  - Plotly
  - Streamlit
  - Parquet
  - tracemalloc

ai: false
aiNote: ""
aiImage:
  src: ""
  alt: ""

links:
  live: ""
  repo: "https://github.com/JTHCode/Data-Structures-Benchmark-Lab"
  caseStudy: "https://medium.com/@jthgraphics/do-data-structures-really-scale-i-ran-26-000-benchmarks-to-find-out-992dafe1e45b"

cover: "/projects/data-structure-benchmarking/lab-search-time.png"
coverAlt: "Log-scale line chart of search time against data size for six data structures. The linked list climbs steeply while the other five stay close to flat, with the hash table lowest."
images:
  - src: "/projects/data-structure-benchmarking/lab-insert-time.png"
    alt: "Log-scale line chart of insert time against data size from 10,000 to 1,000,000 keys for a linked list, hash table, binary search tree, skip list, LAT and radix trie"

callouts:
  - label: "Problem"
    text: "Big-O tells you how a structure should scale. I wanted measured numbers for time and memory on realistic data."
  - label: "Lab"
    text: "Six structures, seven dataset sizes from 10,000 to 1,000,000 keys, and 50 seeded runs per combination."
  - label: "TrieBench"
    text: "A standard trie and a compressed trie, both written from scratch, compared on timings, node count and branching."
  - label: "Output"
    text: "Raw CSV and Parquet results, plus charts, kept separate from any conclusions."

measureLead: "What the lab covers."
metrics:
  - label: "Data structures in the lab"
    value: "6"
  - label: "Largest dataset, in keys"
    value: "1,000,000"
  - label: "Seeded runs per structure and size"
    value: "50"
  - label: "Tries written from scratch"
    value: "2"
---

## Overview

Data Structure Benchmarking is two small research projects that share one question: how do data structures behave when the data gets large? The Data-Structures Benchmark Lab times and measures the memory of six structures across seven dataset sizes. TrieBench goes deeper on one comparison, a standard trie against a compressed trie, and puts the results in a Streamlit app. Both are Python, both are reproducible from a seed, and both were built in the summer of 2025.

## The problem

Textbook complexity tells you how a structure should scale, but it says nothing about constants, memory overhead or what a real workload does to it. I wanted measured numbers instead: how long a search takes at a million keys, how much memory a structure holds, and where one structure overtakes another. Collecting those numbers carefully needs a harness that runs every structure the same way, repeats each measurement, and records enough to check the work later.

## What I built

The lab runs a suite of operations (creation, search, min, max and insert) against a linked list, hash table, binary search tree, skip list, radix trie and a Linked Array Tree. I built the Linked Array Tree from a research paper on constant-time search structures. Each combination of structure and dataset size is run 50 times with a fixed seed, and searches use a mix of keys that are present and keys that are missing. Results are written as CSV and Parquet files, and a separate script turns them into log-scale charts. A new structure joins the suite by implementing a handful of methods and adding itself to the config.

TrieBench compares a standard trie with a compressed (radix) trie, both written by hand. It measures exact search, prefix search, prefix enumeration, full traversal, insertion and deletion, along with node count, memory use and average branching factor. It generates its own test data for three workloads: English words, URLs and IP addresses. A Streamlit app shows the results.

## Technical notes

- Timing uses Python's `perf_counter_ns`. The lab records nanoseconds and seconds for every trial, plus the process memory baseline and growth and the peak allocation from `tracemalloc`. Each record also stores its run ID, seed and timestamp.
- The operations are a mapping from an operation name to a function. That keeps the harness generic: the loop does not know which structure it is measuring.
- The lab's charts use log axes on both scales and a chosen set of labelled sizes, so a million-key run and a ten-thousand-key run stay readable on one plot.
- The compressed trie stores labels on edges instead of single characters on nodes. Nodes use `__slots__` and allocate children only when needed, and a node's outgoing edges switch from a small list to a dictionary keyed by first character once the fan-out passes a threshold.
- The compressed trie's traversals are iterative, which avoids Python's recursion limit on deep keys. Its prefix search returns the node and any pending remainder of an edge label, which is what makes prefix search and enumeration correct when a prefix ends partway along an edge.
- Both tries take an optional normalizer, `str.casefold` by default, and both support batch inserts and deletes that sort and de-duplicate their input once.
- The URL generator follows documented distributions: scheme split, domain choice from a ranked list of top sites, path depth, file extensions, query strings and fragments. I validated the output with `urllib.parse`.
- Test modules cover each trie's operations, the metric recorders and the workload generators.

## Outcome

In the lab's search chart, linked-list search time grows steeply with dataset size while the other five structures stay close to flat, and the hash table is the fastest throughout. The insert chart shows the structures separating as datasets grow, with the hash table lowest and the linked list highest. In TrieBench's rerun after I fixed the compressed trie and the harness, the compressed trie used 2.4x to 19x less memory and 2.3x to 60x fewer nodes than the standard trie across English words, IPv4 addresses and URLs, and enumerated and traversed keys faster. Exact searches on short keys were about 1.6x to 2.5x slower in Python. Inserts were roughly even on words and IPv4 and about 9x faster on URLs. The lab deliberately stops at raw data and charts, so anyone can draw their own conclusions from the same numbers.

## What I'd do next

TrieBench's URL runs stop at 15,000 keys because generating URLs is slow, so a faster generator would allow larger sizes. In the lab I would add delete, update and range operations, a few more structures such as AVL trees, and confidence intervals so the charts show the spread across the 50 runs instead of only the averages.
