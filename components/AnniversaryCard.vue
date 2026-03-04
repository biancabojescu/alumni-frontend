<template>
  <article
    class="flex w-full h-[400px] lg:gap-20 items-center max-lg:mt-10 max-lg:flex-col max-lg:h-auto"
    :class="{ 'flex-row-reverse': reverse }"
  >
    <div
      class="flex flex-col w-full text-center items-center flex-1 gap-1.5 px-2 py-8 lg:py-20"
      :class="reverse ? 'lg:items-end' : 'lg:items-start'"
    >
      <h3
        class="text-3xl lg:text-4xl font-medium tracking-wider leading-8 text-yellow-300 uppercase"
      >
        {{ title }}
      </h3>
      <p
        class="w-full mt-2.5 text-center items-center text-xl lg:text-2xl leading-7 text-white"
        :class="
          reverse ? 'lg:text-end lg:items-end' : 'lg:text-start lg:items-start'
        "
      >
        {{ description }}
      </p>
    </div>
    <img
      :src="imageUrl"
      :alt="imageAlt"
      class="object-cover rounded-3xl h-[400px] w-[792px] max-lg:w-full"
    />
  </article>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  reverse?: boolean;
}>();
</script>
