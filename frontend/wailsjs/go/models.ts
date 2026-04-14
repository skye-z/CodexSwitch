export namespace app {
	
	export class FeatureItem {
	    key: string;
	    label: string;
	    description: string;
	    confidence: string;
	    defaultValue: boolean;
	    tags: string[];
	    value: boolean;
	    managed: boolean;
	
	    static createFrom(source: any = {}) {
	        return new FeatureItem(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.key = source["key"];
	        this.label = source["label"];
	        this.description = source["description"];
	        this.confidence = source["confidence"];
	        this.defaultValue = source["defaultValue"];
	        this.tags = source["tags"];
	        this.value = source["value"];
	        this.managed = source["managed"];
	    }
	}
	export class StateResponse {
	    configPath: string;
	    projectURL: string;
	    fileExists: boolean;
	    locale: string;
	    features: FeatureItem[];
	
	    static createFrom(source: any = {}) {
	        return new StateResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.configPath = source["configPath"];
	        this.projectURL = source["projectURL"];
	        this.fileExists = source["fileExists"];
	        this.locale = source["locale"];
	        this.features = this.convertValues(source["features"], FeatureItem);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	export class ApplyResponse {
	    state: StateResponse;
	    backupPath: string;
	    message: string;
	
	    static createFrom(source: any = {}) {
	        return new ApplyResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.state = this.convertValues(source["state"], StateResponse);
	        this.backupPath = source["backupPath"];
	        this.message = source["message"];
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}
	
	export class ResetResponse {
	    features: FeatureItem[];
	
	    static createFrom(source: any = {}) {
	        return new ResetResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.features = this.convertValues(source["features"], FeatureItem);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

}

