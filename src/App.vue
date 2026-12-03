<template>
  <div>
    <header>
      <div class="container">
        <h1>Calcolatore Mahjong</h1>
        <div id="QuickModeSwitcher" class="btn-group m-r">
          <button :class="{ active: mode === 'simple' }" @click="switchMode('simple')">Semplificato</button>
          <button :class="{ active: mode === 'advanced' }" @click="switchMode('advanced')">Completo</button>
        </div>

        <button @click="reset">Reset</button>
        <button class="text" style="font-size: 1.3rem;" title="Modifica configurazione regole" @click="rulesetConfigurationModal = true">
          <font-awesome-icon :icon="settingsIcon" />
        </button>
      </div>
    </header>

    <main>
      <advanced-calculator-component v-if="mode === 'advanced'" :ruleset="ruleset" />
      <simple-calculator-component v-if="mode === 'simple'" :ruleset="ruleset" />
    </main>

    <configuration-modal-component :open="rulesetConfigurationModal" :ruleset="ruleset" :mode="mode" :locale="locale" @updateRuleset="updateRuleset" @updateMode="switchMode" @updateLocale="switchLocale" @close="rulesetConfigurationModal = false" />
  </div>
</template>

<script>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCog } from '@fortawesome/free-solid-svg-icons'
import { getRuleset, setRuleset } from './ruleset'
import { availableLocales, defaultLocale, setLocale } from './i18n'
import ConfigurationModalComponent from './components/ConfigurationModal.vue'
import AdvancedCalculatorComponent from './components/AdvancedCalculator.vue'
import SimpleCalculatorComponent from './components/SimpleCalculator.vue'
import eventBus from './event-bus'

const modeLocalStorageKey = 'riichi-pointer-mode'
const localeLocalStorageKey = 'riichi-pointer-locale'

export default {
  components: {
    FontAwesomeIcon,
    ConfigurationModalComponent,
    AdvancedCalculatorComponent,
    SimpleCalculatorComponent
  },

  data () {
    return {
      ruleset: null, // define the ruleset used by the calculator
      locale: mapLocale(localStorage[localeLocalStorageKey]),
      settingsIcon: faCog,
      rulesetConfigurationModal: false, // indicate if the ruleset configuration modal is open
      mode: mapMode(localStorage[modeLocalStorageKey])
    }
  },

  created () {
    this.ruleset = getRuleset()
    setLocale(this.locale)
  },

  methods: {
    reset () {
      eventBus.emit('reset')
    },

    updateRuleset (key, options) {
      setRuleset(key, options)
      this.ruleset = getRuleset()
    },

    switchMode (mode) {
      if (this.mode !== mode) {
        localStorage[modeLocalStorageKey] = mode
        this.mode = mode
      }
    },

    switchLocale (locale) {
      if (availableLocales.some(x => x.value === locale) && this.locale !== locale) {
        this.locale = locale
        localStorage[localeLocalStorageKey] = locale
        setLocale(locale)
      }
    }
  }
}

function mapMode (mode) {
  const defaultMode = 'advanced'
  const validModes = ['simple', 'advanced']

  if (mode == null || !validModes.includes(mode)) return defaultMode

  return mode
}

function mapLocale (locale) {
  return availableLocales.some(x => x.value === locale) ? locale : defaultLocale
}
</script>

<style>
#QuickModeSwitcher {
  display: none;
}

@media (min-width: 500px) {
  #QuickModeSwitcher {
    display: block;
    display: flex;
  }
}
</style>
