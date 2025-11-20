import { Injectable } from '@angular/core';

export interface MFEConfig {
  name: string;
  route: string; // Route path in shell (e.g., 'tas', 'frm')
  url: string;
  fallbackUrl?: string;
  exposedModule: string;
  displayName: string;
  icon: string;
  version: string;
  enabled?: boolean;
  
}

@Injectable({
  providedIn: 'root'
})
export class MfeConfigService {
  private mfeConfigs: MFEConfig[] = [
    {
      // MUST MATCH webpack.config.js (remote name)
      name: 'repoTasMfe',
      route: 'tas',

      // MUST MATCH manifest.json
      url: 'http://localhost:4201/remoteEntry.js',

      // MUST MATCH remote webpack expose key
      exposedModule: './NavComponent',

      displayName: 'TAS Navigation',
      icon: '📊',
      version: '1.0.0'
    },
    {
      name: 'repoFrmMfe',
      route: 'frm',
      url: 'http://localhost:4202/remoteEntry.js',
      exposedModule: './FeatureModule',
      displayName: 'FRM Module',
      icon: '📝',
      version: '1.0.0'
    }
  ];

  getMFEConfigs(): MFEConfig[] {
    return this.mfeConfigs.filter(config => config.enabled !== false);
  }

  getMFEConfig(name: string): MFEConfig | undefined {
    return this.mfeConfigs.find(config => config.name === name);
  }

  async loadMFEConfig(): Promise<void> {
    try {
      const response = await fetch('/assets/mf.manifest.json');
      const config = await response.json();
      this.mfeConfigs = config.mfes || this.mfeConfigs;
    } catch (error) {
      console.warn('Using default MFE configuration');
    }
  }
}
