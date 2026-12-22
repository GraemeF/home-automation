<script lang="ts">
  import Spinner from '#lib/components/Spinner.svelte';
  import { appSettingsStore } from '#lib/stores/appsettings.ts';
  import { homeStore } from '#lib/stores/home.ts';
  import '../app.css';
  import type { LayoutData } from './$types';
  import type { Snippet } from 'svelte';

  interface Props {
    data: LayoutData;
    children: Snippet;
  }

  let { data, children }: Props = $props();

  $appSettingsStore = data;
</script>

<div class="container mx-auto">
  {@render children()}

  {#if !$homeStore.connected}
    <div
      class="w-full h-full fixed block top-0 left-0 bg-white opacity-75 z-50"
    >
      <span
        class="opacity-75 top-1/2 mx-auto relative flex items-center justify-center"
      >
        <Spinner />
      </span>
    </div>
  {/if}
</div>
