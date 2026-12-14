import DefaultTheme from 'vitepress/theme'
import ItemCard from './components/ItemCard.vue'
import Recipe from './components/Recipe.vue'
import ItemGrid from './components/ItemGrid.vue'
import AdvancementTable from './components/AdvancementTable.vue'
import WiringDiagram from './components/WiringDiagram.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ItemCard', ItemCard)
    app.component('Recipe', Recipe)
    app.component('ItemGrid', ItemGrid)
    app.component('AdvancementTable', AdvancementTable)
    app.component('WiringDiagram', WiringDiagram)
  },
}
