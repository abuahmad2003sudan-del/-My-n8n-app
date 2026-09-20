/** Server-side adapters should implement submit(lead). No credentials belong in browser code. */
export class LeadProvider { async submit(){throw new Error('No lead provider configured')} }
export class WebhookProvider extends LeadProvider { constructor(endpoint,fetcher=fetch){super();this.endpoint=endpoint;this.fetcher=fetcher} async submit(lead){const response=await this.fetcher(this.endpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(lead)});if(!response.ok)throw new Error('Lead submission failed')} }
export const createWhatsAppHref=(number,message='I would like a private presentation.')=>`https://wa.me/${String(number).replace(/\D/g,'')}?text=${encodeURIComponent(message)}`;
