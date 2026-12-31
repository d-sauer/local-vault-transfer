import { FileSystemAdapter, Menu, Plugin } from 'obsidian';
import { addCommands, addMenuCommands, transferItems, transferPlugins } from './commands';
import { migrateSettings, SettingTab, unixNormalizePath, LocalVaultsTransferSettings } from './settings';

export default class LocalVaultsTransferPlugin extends Plugin {
	settings!: LocalVaultsTransferSettings;

	async onload() {
		await this.loadSettings();

		addCommands(this);
		addMenuCommands(this);

		// Notes are the usual transfer, so they come first; plugins are the second kind.
		this.addRibbonIcon('folder-output', 'Transfer to other vaults', (event) => {
			const file = this.app.workspace.getActiveFile();
			new Menu()
				.addItem((item) =>
					item
						.setTitle('Transfer current note…')
						.setIcon('file-output')
						.setDisabled(!file)
						.onClick(() => {
							if (file) void transferItems(this, [file]);
						}),
				)
				.addItem((item) =>
					item
						.setTitle('Transfer plugins…')
						.setIcon('puzzle')
						.onClick(() => void transferPlugins(this)),
				)
				.showAtMouseEvent(event);
		});

		this.addSettingTab(new SettingTab(this.app, this));
	}

	currentVaultPath(): string {
		const adapter = this.app.vault.adapter;
		return adapter instanceof FileSystemAdapter ? unixNormalizePath(adapter.getBasePath()) : '';
	}

	async loadSettings() {
		this.settings = migrateSettings((await this.loadData()) as Record<string, unknown> | null);
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}
