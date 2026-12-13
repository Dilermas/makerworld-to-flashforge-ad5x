// Configuracoes da extensao (compartilhadas entre o MakerWorld e a pagina de opcoes).

const AX_SETTING_DEFAULTS = {
  // Impressora de destino
  printerModel: 'Flashforge AD5X',
  nozzle: 'auto',                       // 'auto' = mesmo bico do projeto (se a AD5X tiver), senao 0.4

  // Perfil de processo
  printProfileMode: 'preserve',         // 'preserve' = altura de camada do autor | 'force'
  forcedLayerHeight: '0.20',
  keepAuthorSettings: true,             // aplica paredes, preenchimento, suporte... do autor

  // Filamentos
  filamentPresetMode: 'flashforge',     // a AD5X so tem perfis da marca FlashForge
  padFilaments: false,                  // completa ate 4 filamentos (entradas do IFS)

  // Ajustes
  fixPlatePositions: true,              // reposiciona placas quando a mesa de origem e diferente
  forceExcludeObject: false,

  // Download do arquivo convertido (herdado da extensao do U1)
  downloadMethod: null,
  forceDownloadFilename: false,

  // Diagnostico
  debugReport: true,
  u1TestFault: 'none',
};
