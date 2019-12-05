<template>
  <v-app>
    <v-navigation-drawer
      v-model="drawer"
      :mini-variant="miniVariant"
      :clipped="clipped"
      fixed
      app
      class="amber lighten-4 v-card--reveal display-3 black--text"
    >
      <v-list>
        <v-list-item
          v-for="(item, i) in items"
          :key="i"
          :to="item.to"
          router
          exact
        >
          <v-list-item-action>
            <v-icon color="green">{{ item.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content class="brown--text">
            <v-list-item-title v-text="item.title"/>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
    <v-app-bar
      color="#91a435"
      :clipped-left="clipped"
      fixed
      app
      dark
    >
      <v-app-bar-nav-icon @click.stop="drawer = !drawer" />
      <v-tooltip rigth>
          <v-btn
            slot="activator"
            @click.stop="miniVariant = !miniVariant"
            icon
          >
              <v-icon>mdi-{{ `chevron-${miniVariant ? 'right' : 'left'}` }}</v-icon>
          </v-btn>
        <span>Extender Menú</span>
        </v-tooltip>
      <v-toolbar-title v-text="title"/>
      <v-spacer />
      <img src="/logo.png" width="12%" max-height="5%" alt="Logo Kananfleet"/>
    </v-app-bar>
    <v-content>
      <v-container>
        <nuxt />
      </v-container>
    </v-content>
    <v-footer
      :fixed="fixed"
      app
    >
      <span>&copy; 2019</span>
    </v-footer>
  </v-app>
</template>
<style
        lang="scss">
  @import "../node_modules/@ag-grid-community/all-modules/dist/styles/ag-grid.css";
  @import "../components/ag-theme-kananfleet";
  .v-card--reveal {
    bottom: 0;
    justify-content: center;
    opacity: 1;
    font-weight: bold;
  }
</style>
<script>
export default {
  data () {
    return {
      clipped: false,
      drawer: false,
      fixed: false,
      items: [
        {
          icon: 'mdi-clipboard-text',
          title: 'Gestión Hojas de Inspección',
          to: '/' + window.SocioID
        },
        {
          icon: 'mdi-clipboard-check',
          title: 'Gestión Recepción de Taller',
          to: '/recepcionTaller'
        }
      ],
      miniVariant: false,
      right: true,
      rightDrawer: false,
      title: 'Kananfleet ®'
    }
  }
}
</script>
