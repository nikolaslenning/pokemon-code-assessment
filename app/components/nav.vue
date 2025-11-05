<script setup lang="ts">
</script>

<template >
    <header class="navbar-bg">
        <nav class="navbar">
            <RouterLink  to="/" class="home-link" aria-label="home page link">
                <img src="/poke-logo.png" />
            </RouterLink >
             <RouterLink class="button" to="/" v-if="$route.path !== '/'" aria-label="home page return link">Return to the Home Page!</RouterLink>
        </nav>
    </header>
</template>

<style>
.navbar-bg {
    background-color: #3d7dca;
    padding: 1rem;
    margin-bottom: 2rem;
    position: -webkit-sticky;
    position: sticky;
    top: 0
}

.navbar {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin: auto;
    max-width: 1300px;
}

.button {
    background-color: #ffcb05;
    border-radius: 8px;
    color: #003a70;
    padding: 1rem 2rem;
    font-weight: 700;
    text-decoration: none;
    &:hover {
        background-color: #003a70;
        color: #ffcb05;
    }
}

.poke-card {
    text-align: center;
}
</style>