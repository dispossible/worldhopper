<template>
    <div class="map">
        <div class="ring outer">
            <div class="ring">
                <div class="ring">
                    <div class="ring">
                        <div class="ring inner">
                            <PlanetGroup name="Mistborn Era One"> </PlanetGroup>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.map {
    --ring-count: 5;
    --ring-width: clamp(200px, 50vmin, 400px);
    --map-radius: calc(var(--ring-width) * var(--ring-count));
    padding-bottom: var(--ring-width);
}
.ring {
    padding: var(--ring-width);
    border: 1px solid var(--color-accent);
    border-radius: 999vw;
    width: fit-content;
    position: relative;
}
.outer {
    margin-left: calc(var(--map-radius) * -1);
}
</style>
