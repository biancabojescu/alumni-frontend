<template>
  <section id="aniversari" class="px-8 lg:px-20 py-0">
    <div class="flex flex-col gap-10">
      <AnniversaryCard
        v-for="(card, index) in anniversaryCards"
        :key="card.year"
        v-bind="card"
        :image-url="getImageForYear(card.year, currentIndex)"
        :class="{ fade: index === currentIndex }"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
const anniversaryCards = ref<AnniversaryCard[]>([
  {
    year: "2024",
    title: "Aniversare 2024",
    description: "Un nou început plin de energie și idei fresh!",
    imageAlt: "Anniversary 2024",
  },
  {
    year: "2023",
    title: "Aniversare 2023",
    description: "Am crescut, am râs, am făcut magie împreună!",
    imageAlt: "Anniversary 2023",
    reverse: true,
  },
  {
    year: "2022",
    title: "Aniversare 2022",
    description: "Un an de provocări, zâmbete și reușite!",
    imageAlt: "Anniversary 2022",
  },
  {
    year: "2021",
    title: "Aniversare 2021",
    description: "Am pus bazele pentru tot ce avea să urmeze!",
    imageAlt: "Anniversary 2021",
    reverse: true,
  },
  {
    year: "2020",
    title: "Aniversare 2020",
    description: "Totul a început cu pasiune și prietenie!",
    imageAlt: "Anniversary 2020",
  },
]);

const currentIndex = ref(0);

const getImageForYear = (year: string, index: number) => {
  return `images/grup/${year}/img_0${index + 1}.jpg`;
};

onMounted(() => {
  setInterval(() => {
    currentIndex.value =
      (currentIndex.value + 1) % anniversaryCards.value.length;
  }, 7000);
});
</script>

<style scoped>
.fade {
  animation: fade 5s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes fade {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}
</style>
