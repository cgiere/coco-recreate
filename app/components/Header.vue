<template>
    <button 
        class="header-toggle"
        type="button"
        :aria-expanded="isOpen"
        aria-controls="header"
        @click="isOpen != isOpen"
    >
    {{ isOpen ? 'Close' : 'Menu' }}
    </button>

    <header id="header" :class="{ 'is-open': isOpen }">
        header section
    </header>
</template>

<script>
const isOpen = ref(false)
</script>

<style lang="scss">
.header-toggle {
    position: fixed;
    top: 24px;
    right: span(1);
    z-index: 501;
}

#header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100px;
    padding: 0 span(1);
    box-sizing: border-box;
    z-index: 500;
    background-color: aqua;
    
    transform: translateY(-100%);
    transition: tranform 0.25s ease;
    pointer-events: none;
}

#header.is-open {
    transform: translateY(0);
    pointer-events: auto;
}
</style>