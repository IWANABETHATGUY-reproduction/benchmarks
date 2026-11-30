# Usage:
#   make bench [BENCH=three]   benchmark every tool on one benchmark (hyperfine)
#   make bench-all             benchmark every tool on every benchmark
#   make chart [BENCH=three]   benchmark one benchmark and write charts/<bench>.svg
#   make chart-all             benchmark everything and write a chart per benchmark
#   make build-<tool>          single timed build of one tool, e.g. make build-esbuild BENCH=rome
#   make generate              (re)generate the synthetic benchmarks
# Pass extra runner options with ARGS, e.g. make bench ARGS="--warmup 3 --tool parcel3".
BENCH ?= three
export BENCH
ARGS ?=

ENTRIES = $(shell node -p "require('./benches/$(BENCH)/bench.json').entries.map(e => 'benches/$(BENCH)/' + e).join(' ')")
PLATFORM = $(shell node -p "require('./benches/$(BENCH)/bench.json').platform || 'browser'")
OUT := dist/$(BENCH)
ROLLDOWN_CONFIG = $(if $(filter react-dashboard,$(BENCH)),rolldown-dashboard.config.mjs,rolldown.config.mjs)

.PHONY: bench bench-all chart chart-all generate build build-parcel3 build-parcel3-local build-esbuild build-rolldown build-rspack build-vite clean

bench:
	node scripts/run.mjs --bench $(BENCH) $(ARGS)

bench-all:
	node scripts/run.mjs $(ARGS)

chart:
	node scripts/run.mjs --bench $(BENCH) --chart charts $(ARGS)

chart-all:
	node scripts/run.mjs --chart charts $(ARGS)

build: build-parcel3 build-esbuild build-rolldown build-rspack

generate:
	node scripts/generate.mjs
	node benches/react-dashboard/generate.mjs

build-parcel3:
	rm -rf $(OUT)/parcel3
	time ./node_modules/.bin/parcel build $(ENTRIES) --dist-dir $(OUT)/parcel3
	du -h $(OUT)/parcel3/*.js

build-parcel3-local:
	rm -rf $(OUT)/parcel3
	time ~/dev/parcel/target/release/parcel build $(ENTRIES) --dist-dir $(OUT)/parcel3
	du -h $(OUT)/parcel3/*.js

build-esbuild:
	rm -rf $(OUT)/esbuild
	time ./node_modules/.bin/esbuild $(ENTRIES) --bundle --minify --sourcemap --platform=$(PLATFORM) \
		--format=esm --splitting --jsx=automatic --loader:.svg=file --outdir=$(OUT)/esbuild
	du -h $(OUT)/esbuild/*.js

build-rolldown:
	time ./node_modules/.bin/rolldown -c $(ROLLDOWN_CONFIG)
	du -h $(OUT)/rolldown/*.js

build-rspack:
	time ./node_modules/.bin/rspack build -c rspack.config.mjs
	du -h $(OUT)/rspack/*.js

build-vite:
	time ./node_modules/.bin/vite build --config vite.config.mjs
	du -h $(OUT)/vite/*.js

clean:
	rm -rf dist
