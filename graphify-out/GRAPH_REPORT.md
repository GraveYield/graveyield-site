# Graph Report - graveyield-site  (2026-12-13)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 66 nodes · 61 edges · 9 communities (7 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8ef1da18`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- updates
- graphify.yml
- steps
- security-guard.yml
- on
- guard-scan
- steps
- vercel.json
- README.md

## God Nodes (most connected - your core abstractions)
1. `updates` - 6 edges
2. `schedule` - 5 edges
3. `steps` - 5 edges
4. `on` - 5 edges
5. `steps` - 5 edges
6. `build-graph` - 4 edges
7. `guard-scan` - 4 edges
8. `concurrency` - 3 edges
9. `on` - 3 edges
10. `push` - 3 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (9 total, 2 thin omitted)

### Community 0 - "updates"
Cohesion: 0.17
Nodes (11): day, interval, time, timezone, updates, directory, labels, open-pull-requests-limit (+3 more)

### Community 1 - "graphify.yml"
Cohesion: 0.18
Nodes (10): concurrency, cancel-in-progress, group, name, on, push, workflow_dispatch, permissions (+2 more)

### Community 2 - "steps"
Cohesion: 0.18
Nodes (11): permissions, runs-on, steps, jobs, build-graph, contents, name, run (+3 more)

### Community 3 - "security-guard.yml"
Cohesion: 0.25
Nodes (7): concurrency, cancel-in-progress, group, name, permissions, contents, security-events

### Community 4 - "on"
Cohesion: 0.25
Nodes (8): on, pull_request, push, schedule, workflow_dispatch, branches, branches, cron

### Community 5 - "guard-scan"
Cohesion: 0.33
Nodes (6): run, defaults, runs-on, jobs, guard-scan, shell

### Community 6 - "steps"
Cohesion: 0.33
Nodes (6): steps, name, run, uses, with, fetch-depth

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `guard-scan` connect `guard-scan` to `steps`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Why does `jobs` connect `guard-scan` to `security-guard.yml`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Why does `on` connect `on` to `security-guard.yml`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._