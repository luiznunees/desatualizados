import puppeteer, { Browser, Page } from 'puppeteer';
import { sleep } from '../utils/phoneNormalizer';

interface PropertyData {
    vista_id: string;
    endereco: string;
    proprietario: string;
    telefone: string;
    dias_desatualizado: number;
}

export class VistaService {
    private browser: Browser | null = null;
    private page: Page | null = null;

    async login(): Promise<void> {
        console.log('🚀 Starting Vista Soft Login...');
        this.browser = await puppeteer.launch({
            headless: true, // Set to false for debugging if needed (requires UI)
            args: ['--no-sandbox', '--disable-setuid-sandbox'] // Required for Docker
        });

        this.page = await this.browser.newPage();

        try {
            await this.page.goto(process.env.VISTA_URL || 'https://crmx.novovista.com.br/vista', {
                waitUntil: 'networkidle2'
            });

            // Fill credentials
            await this.page.type('#inputEmail', process.env.VISTA_USER || '');
            await this.page.type('#inputPassword', process.env.VISTA_PASS || '');
            await this.page.click('#btnLogin');

            await this.page.waitForNavigation({ waitUntil: 'networkidle2' });
            console.log('✅ Logged in successfully');
        } catch (error) {
            console.error('❌ Login failed:', error);
            if (this.browser) await this.browser.close();
            throw error;
        }
    }

    async extractOutdatedProperties(): Promise<PropertyData[]> {
        if (!this.page) {
            throw new Error('Browser not initialized. Call login() first.');
        }

        try {
            console.log('🔍 Navigating to Properties page...');
            // Ensure we are at the right URL or navigate
            // URL might be /vista/imoveis or similar. Prompt said: navigate to '.../vista/imoveis'
            await this.page.goto('https://crmx.novovista.com.br/vista/imoveis', { waitUntil: 'networkidle2' });

            // Wait for the elements to load
            await this.page.waitForSelector('.indicador-historico', { timeout: 10000 });

            const properties = await this.page.evaluate(() => {
                const items: any[] = [];
                const statusDivs = document.querySelectorAll('.indicador-historico');

                statusDivs.forEach((div) => {
                    const diasTexto = div.querySelector('.indicador-texto')?.textContent;
                    if (!diasTexto) return;

                    // Extract digits
                    const dias = parseInt(diasTexto.replace(/\D/g, ''));

                    if (dias >= 30) {
                        // Traverse up to find the card. Prompt says: div.closest('.imovel-card')
                        // Note: Class name might need adjustment based on real HTML, utilizing prompt assumption
                        const imovelCard = div.closest('.imovel-card') as HTMLElement;

                        if (imovelCard) {
                            items.push({
                                vista_id: imovelCard.dataset.id || '',
                                endereco: imovelCard.querySelector('.endereco')?.textContent?.trim() || '',
                                proprietario: imovelCard.querySelector('.proprietario')?.textContent?.trim() || '',
                                telefone: imovelCard.querySelector('.telefone')?.textContent?.trim() || '',
                                dias_desatualizado: dias
                            });
                        }
                    }
                });
                return items;
            });

            console.log(`✅ Extracted ${properties.length} outdated properties`);
            return properties.slice(0, 300); // Limit as per prompt
        } catch (error) {
            console.error('❌ Extraction failed:', error);
            return [];
        }
    }

    async close() {
        if (this.browser) {
            await this.browser.close();
            this.browser = null;
            this.page = null;
        }
    }
}

export const vistaService = new VistaService();
