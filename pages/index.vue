<template>
  <v-layout row wrap>
    <v-flex lg12 md12>
      <div class="headline">
        <v-icon color="black">
          mdi-clipboard-text
        </v-icon> Gestión Hojas de Inspección
        <hr class="my-3">
      </div>
      <!-- -->
      <v-layout row wrap>
        <v-flex xs2 sm2 md2 style="margin-left: 1%;">
          <v-form
            v-model="valid"
            lazy-validation
          >
            <v-flex xs12 sm12 md12>
              <v-dialog
                ref="modEdit"
                v-model="mfechaEdit"
                :return-value.sync="fcalendarEdit"
                persistent
                lazy
                full-width
                width="290px"
              >
                <template v-slot:activator="{ on }">
                  <v-text-field
                    v-model="fcalendarEdit"
                    label="Fecha Inicial"
                    hint="Ingrese una fecha inicial"
                    prepend-icon="mdi-calendar"
                    v-on="on"
                    readonly>
                  </v-text-field>
                </template>
                <v-date-picker v-model="fcalendarEdit" scrollable>
                  <v-spacer></v-spacer>
                  <v-btn flat color="red" dark @click="mfechaEdit = false">Cancel</v-btn>
                  <v-btn flat color="success" @click="$refs.modEdit.save(fcalendarEdit)">OK</v-btn>
                </v-date-picker>
              </v-dialog>
            </v-flex>
          </v-form>
        </v-flex>
        <v-flex xs2 sm2 md2 style="margin-left: 1%;">
          <v-form
                  v-model="validFinal"
                  lazy-validation>
            <v-flex xs12 sm12 md12>
              <v-dialog
                      ref="fFinal"
                      v-model="mfechaEditFinal"
                      :return-value.sync="fcalendarFinal"
                      persistent
                      lazy
                      full-width
                      width="290px"
              >
                <template v-slot:activator="{ on }">
                  <v-text-field
                          v-model="fcalendarFinal"
                          label="Fecha Final"
                          hint="Ingrese una fecha inicial"
                          prepend-icon="mdi-calendar"
                          readonly
                          v-on="on"
                  ></v-text-field>
                </template>
                <v-date-picker v-model="fcalendarFinal" scrollable>
                  <v-spacer></v-spacer>
                  <v-btn flat color="red" dark @click="mfechaEditFinal = false"> Cancel </v-btn>
                  <v-btn flat color="success" @click="$refs.fFinal.save(fcalendarFinal)"> OK </v-btn>
                </v-date-picker>
              </v-dialog>
            </v-flex>
          </v-form>
        </v-flex>
        <v-flex xs4 sm4 md4>
          <div style="margin-left: 3%; margin-top: 5%;">
          <v-btn small color="primary"><v-icon>mdi-magnify</v-icon>Buscar</v-btn>
          <v-btn small color="success" @click="agregarInspeccion"><v-icon>mdi-plus-circle-outline</v-icon> Agregar </v-btn>
          <v-btn small color="warning"><v-icon>mdi-printer</v-icon> Imprimir </v-btn>
          </div>
        </v-flex>
        <ag-grid-vue
                style="width: 100%; height: 410px; margin-left: 1%;"
                class="ag-theme-blue"
                :columnDefs="columnDefs"
                :rowData="rowData"
                :modules="modules">
        </ag-grid-vue>
      </v-layout>
      <!-- -->
    </v-flex>
    <template>
      <v-layout row justify-center>
        <v-dialog v-model="dialog" fullscreen hide-overlay transition="dialog-bottom-transition">
          <v-card>
            <v-toolbar dark color="#607D8B">
              <v-btn icon @click="dialog = false">
                <v-icon>mdi-close</v-icon>
              </v-btn>
              <v-toolbar-title><v-icon>mdi-plus-circle-outline</v-icon> Agregar Inspección</v-toolbar-title>
              <v-spacer></v-spacer>
              <v-toolbar-items>
              </v-toolbar-items>
              <v-btn dark color="#91a435" @click="dialog = false">
                <v-icon>mdi-content-save</v-icon> Guardar
              </v-btn>
            </v-toolbar>
            <template>
              <v-stepper v-model="e6" vertical>
                <v-stepper-step :complete="e6 > 1" step="1">
                  Datos Generales
                  <!--<small>Summarize if needed</small>-->
                </v-stepper-step>

                <v-stepper-content step="1">
                  <v-card height="340px">

                      <v-row>
                        <v-col cols="12" sm="6" md="3">
                          <v-autocomplete
                                  label="Cliente"
                                  :items="['Ittai','Otro Cliente']"
                                  hint="Debe de elegir un cliente"
                          ></v-autocomplete>
                        </v-col>
                        <v-col cols="12" sm="6" md="3">
                          <v-text-field label="Contrato" hint="Ingrese el número de contrato"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6" md="3">
                          <v-text-field
                                  label="Factura"
                                  hint="Ingrese el número de factura"
                                  required
                          ></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6" md="3">
                          <v-text-field
                                  label="Estación Dueña"
                                  hint="Ingrese la estación dueña"
                                  required
                          ></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6" md="3">
                          <v-autocomplete
                                  label="Vehículo"
                                  :items="['Vehiculo 1','Vehículo 2']"
                                  hint="Debe de elegir un vehículo"
                          ></v-autocomplete>
                        </v-col>
                        <v-col cols="12" sm="6" md="3">
                          <v-text-field label="Marca y Modelo" :disabled="true"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6" md="3">
                          <v-text-field label="Color" :disabled="true"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6" md="3">
                          <v-text-field label="Placas" :disabled="true"></v-text-field>
                        </v-col>

                        <v-col cols="12" sm="6">
                          <v-select
                                  :items="['Trabajador 1', 'Trabajador 2', 'Trabajador 3', 'Trabajador 4']"
                                  label="Inspector de Operaciones"
                                  required
                          ></v-select>
                        </v-col>
                        <v-col cols="12" sm="6">
                          <v-text-field label="Marca y Numeración de llantas" :disabled="true"></v-text-field>
                        </v-col>
                      </v-row>
                    <v-btn small color="primary" @click="e6 = 2">Siguiente</v-btn>
                  </v-card>
                  <!--<v-btn text>Cancel</v-btn>-->
                </v-stepper-content>

                <v-stepper-step :complete="e6 > 2" step="2">Estatus Inicial del vehículo</v-stepper-step>

                <v-stepper-content step="2">
                  <v-card height="390px">
                      <v-row>
                        <v-col cols="12" sm="6" md="4">
                          <v-autocomplete
                                  label="Combustible"
                                  :items="['Combustible 1','Combustible 2']"
                                  hint="Debe de elegir un combustible"
                          ></v-autocomplete>
                        </v-col>
                        <v-col cols="12" sm="6" md="4">
                          <v-autocomplete
                                  label="Tipo de combustible"
                                  :items="['Tipo 1','Tipo 2']"
                                  hint="Debe de elegir un tipo de combustible"
                          ></v-autocomplete>
                        </v-col>
                        <v-col cols="12" sm="6" md="4">
                          <v-text-field label="Kilometraje" hint="Ingrese el kilometraje del vehículo"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6" md="4">
                          <v-text-field label="Fecha de Salida" hint="Ingrese la fecha de salida"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="6" md="4">
                          <v-text-field label="Hora de salida" hint="Ingrese la hora de salida"></v-text-field>
                        </v-col>
                        <v-col cols="12" sm="12" md="12">
                          <v-textarea
                                  name="input-7-1"
                                  label="Detalles del vehículo"
                                  hint="Ingrese los detalles del vehículo"
                          ></v-textarea>
                        </v-col>
                      </v-row>
                    <v-btn small color="success" @click="e6 = 1">Regresar</v-btn>
                    <v-btn small color="primary" @click="e6 = 3">Siguiente</v-btn>
                  </v-card>
                </v-stepper-content>

                <v-stepper-step :complete="e6 > 3" step="3">Detalles del Vehículo</v-stepper-step>

                <v-stepper-content step="3">
                  <v-btn small color="success" @click="e6 = 2">Regresar</v-btn>
                  <v-card class="mb-12" height="350px">
                    <v-row>
                      <v-img
                              src="https://inventory-dmg.assets-cdk.com/7/5/6/20606691657x650.jpg"
                              lazy-src="https://inventory-dmg.assets-cdk.com/7/5/6/20606691657x650.jpg"
                              aspect-ratio="1"
                              class="grey lighten-2"
                              max-width="600"
                              max-height="300"
                              draggable="false"
                              @click="getCordenadas"
                              id='img-element'
                      ></v-img>
                      <div v-html="svgTest" ref="incomingDef"></div>
                      <v-col cols="12" sm="6" md="6">
                        Detalles Vehiculo
                        <hr>
                        <v-text-field label="Nombre Detalle" hint="Ingrese el nombre del detalle"></v-text-field>
                        <v-btn small color="success">Agregar X: {{px}} Y: {{py}} </v-btn>

                      </v-col>
                    </v-row>
                  </v-card>
                </v-stepper-content>
              </v-stepper>
            </template>
          </v-card>
        </v-dialog>
      </v-layout>
    </template>
  </v-layout>

</template>
<script>
import { AgGridVue } from '@ag-grid-community/vue'
import { AllCommunityModules } from '@ag-grid-community/all-modules'
import { TweenMax } from 'gsap/TweenMax.js'
import axios from 'axios'
export default {
  validate ({ params }) {
    window.SocioID = params.id
    console.log(window.SocioID)
    return !isNaN(+params.id)
  },
  components: {
    AgGridVue
  },
  data () {
    return {
      valid: false,
      mfechaEdit: false,
      fcalendarEdit: new Date().toISOString().substr(0, 10),
      validFinal: false,
      mfechaEditFinal: false,
      fcalendarFinal: new Date().toISOString().substr(0, 10),
      columnDefs: null,
      rowData: null,
      modules: AllCommunityModules,
      dialog: false,
      panel: [0],
      e6: 1,
      svgTest: null,
      py: 0,
      px: 0,
      valorimg: 0,
      image_width: 0,
      image_height: 0
    }
  },
  methods: {
    agregarInspeccion () {
      const vm = this
      vm.dialog = true
      vm.e6 = 1
    },
    testSOAP () {
      // const unirest = require('unirest')
      // return unirest.get('http://mockbin.com/request')
    },
    getCordenadas (event) {
      const vm = this
      const i = document.querySelector('#img-element')
      vm.image_width = i.offsetWidth
      vm.image_height = i.offsetHeight
      console.log(event)
      window.ev = event
      vm.px = (event.offsetX)
      vm.py = (event.offsetY)
      console.log(vm.px + ' ' + vm.py)

      vm.svgTest = null
      const newSvg = `<svg
                        width="100%"
                        id="punto-defectiva"
                         height="100%"
                         style="position: absolute; left: 0px; top: 0px;pointer-events: none; z-index: 1000"
                         >
                         <g>
                         <circle
                         cx="${vm.px}"
                         cy="${vm.py}"
                         z="5"
                         r="10"
                         stroke="#91a435"
                         stroke-width="4"
                         fill="#91a435"
                         />
                         </circle>
                         <text
                         x="${vm.px}"
                         y="${vm.py}"
                         text-anchor="middle"
                         color="white"
                         alignment-baseline="central"
                         fill="black">
                         Point
                         </text>
                         </g>
                         </svg>`

      vm.svgTest = newSvg
      if (TweenMax.isTweening(vm.$refs.incomingDef)) {
        TweenMax.killTweensOf(vm.$refs.incomingDef)
        vm.$refs.incomingDef.style.opacity = '1'
      }
      TweenMax.to(vm.$refs.incomingDef, 0.5, { opacity: 0.3, repeat: -1, yoyo: true })
    }
  },
  beforeMount () {
    this.columnDefs = [
      { headerName: 'CLIENTE', field: 'make' },
      { headerName: 'CONTRATO', field: 'model' },
      { headerName: 'VEHICULO', field: 'price' },
      { headerName: 'FACTURA', field: 'datainfo' },
      { headerName: 'INSPECTOR DE OPERACIONES', field: 'info' }
    ]

    this.rowData = [
      { make: 'JOSE ITTAI', model: 'C-1000', price: 'VEH - 1', datainfo: 'F-120', info: 'ALBERTO RAMOS' },
      { make: 'JOSE ITTAI', model: 'C-2001', price: 'VEH - 1', datainfo: 'F-129', info: 'ALBERTO RAMOS' },
      { make: 'JOSE ITTAI', model: 'C-2020', price: 'VEH - 1', datainfo: 'F-150', info: 'ALBERTO RAMOS' }
    ]
  },
  mounted () {
    window.vm = this
    window.apiConsumer = axios.create({
      baseURL: 'http://webapiandroidtest.administraflotilla.com/api/Vehiculo/GetByEmpresaID/50',
      headers: { 'Content-Type': 'application/json;charset=UTF-8', 'X_PUBLIC_KEY': 'da501aae-0b22-407d-857e-243328b526e0', 'X_TIME': '2019-08-02', 'X_TOKEN': 'HqQNcv2a+9gInnFKB6DUFWa3vZsiza/+iFKCPk8gT5E=' } })
    window.configApi = {
      method: 'get',
      withCredentials: true,
      url: 'http://webapiandroidtest.administraflotilla.com/api/Vehiculo/GetByEmpresaID/50',
      headers: { 'Content-Type': 'application/json', 'X_PUBLIC_KEY': 'da501aae-0b22-407d-857e-243328b526e0', 'X_TIME': '2019-08-02', 'X_TOKEN': 'HqQNcv2a+9gInnFKB6DUFWa3vZsiza/+iFKCPk8gT5E='
      }
    }
  }
}
</script>
