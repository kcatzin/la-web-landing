import { ref } from 'vue'
import { Country, State } from '@/types/user.types'
import { UserService } from '@/services/user.service'

export function useCountryStateCity() {
  const countries = ref<Country[]>([])
  const states = ref<State[]>([])
  const loadingCountries = ref(false)
  const loadingStates = ref(false)

  async function loadCountries() {
    try {
      loadingCountries.value = true

      const response = await UserService.getCountries()
      // Normalización
      countries.value = response.map((c: any) => ({
        id: c.id,
        iso2: c.iso2,
        name: c.name
      }))
    } catch (error) {
      console.error('Error loading countries:', error)
    } finally {
      loadingCountries.value = false
    }
  }

  async function loadStates(countryIso2: string) {
    try {
      loadingStates.value = true
      states.value = []

      if (!countryIso2) return

      const response = await UserService.getStatesByCountry(countryIso2)

      states.value = response.map((s: any) => ({
        id: s.id,
        name: s.name
      }))
    } catch (error) {
      console.error('Error loading states:', error)
    } finally {
      loadingStates.value = false
    }
  }

  // cargar paises al inicio
  loadCountries()

  return {
    countries,
    states,
    loadingCountries,
    loadingStates,
    loadCountries,
    loadStates
  }
}
