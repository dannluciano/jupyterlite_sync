import {
  JupyterFrontEnd,
  JupyterFrontEndPlugin
} from '@jupyterlab/application';

import { ISettingRegistry } from '@jupyterlab/settingregistry';

/**
 * Initialization data for the jupyterlite-sync extension.
 */
const plugin: JupyterFrontEndPlugin<void> = {
  id: 'jupyterlite-sync:plugin',
  description: 'A Jupyter Lite extension for syncronization of Virtual File System.',
  autoStart: true,
  optional: [ISettingRegistry],
  activate: (app: JupyterFrontEnd, settingRegistry: ISettingRegistry | null) => {
    console.log('JupyterLab extension jupyterlite-sync is activated!');

    if (settingRegistry) {
      settingRegistry
        .load(plugin.id)
        .then(settings => {
          console.log('jupyterlite-sync settings loaded:', settings.composite);
        })
        .catch(reason => {
          console.error('Failed to load settings for jupyterlite-sync.', reason);
        });
    }
  }
};

export default plugin;
