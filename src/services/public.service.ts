import { ApiService } from './api'

export class PublicService {

	static async sendContact(data: any): Promise<any> {
		return ApiService.post<any>(`/contact-messages`, data)
	}

	static async getVideo(): Promise<any> {
		return ApiService.get<any>(`/landing-page/video`)
	}

}
