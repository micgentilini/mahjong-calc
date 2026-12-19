<template>
  <div
    :class="{ 'tile--hoverable': hoverable, 'tile--disabled': disabled }"
    class="tile"
  >
    <i :class="`tile-icon ${iconSpriteCssClass}`" />
  </div>
</template>

<script>
import { Tile } from '@/core/tile-classes'
import { computed } from 'vue'
import '../assets/tile-icons/sprite.css'

export default {
  props: {
    tile: {
      type: Tile,
      required: true
    },
    hoverable: {
      type: Boolean,
      required: false,
      default: false
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false
    }
  },

  setup (props) {
    return {
      iconSpriteCssClass: computed(() => getTileIconSpriteCssClass(props.tile))
    }
  }
}

function getTileIconSpriteCssClass (tile) {
  if (tile.suit === 'character') return `tile-${tile.value}m`
  if (tile.suit === 'dot') return `tile-${tile.value}p`
  if (tile.suit === 'bamboo') return `tile-${tile.value}s`

  const tileImageBySuit = {
    wind: { east: 'tile-z1', south: 'tile-z2', west: 'tile-z3', north: 'tile-z4' },
    dragon: { red: 'tile-z5', green: 'tile-z6', white: 'tile-z7' },
    season: { spring: 'tile-f1', summer: 'tile-f2', autumn: 'tile-f3', winter: 'tile-f4' },
    flower: { plum: 'tile-f5', orchid: 'tile-f6', chrysanthemum: 'tile-f7', bamboo: 'tile-f8' }
  }

  return tileImageBySuit[tile.suit]?.[tile.value]
}
</script>

<style>
  .tile {
    display: inline-block;
  }

  .tile--disabled {
    opacity: 0.3;
  }

  @media(hover: hover) and (pointer: fine) {
    .tile--hoverable:not(.tile--disabled):hover {
      cursor: pointer;
      position: relative;
      border-color: var(--orange-hover);
    }
    .tile--hoverable:not(.tile--disabled):hover::after {
      content: '';
      background: var(--orange-hover);
      z-index: 1;
      position: absolute;
      top: -1px;
      left: -1px;
      width: calc(100% + 2px);
      height: calc(100% + 2px);
      opacity: 0.5;
      border-radius: 5px;
    }
  }
</style>
