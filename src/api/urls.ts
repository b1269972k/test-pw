class Urls {
    public static DEV3_CORP_INGRESS = 'https://dev3-ebs-eks1-os-nginx-corp.dev.corp.evbg.io';
    public static QA1_CORP_INGRESS = 'https://qa1-qa1-sys-eks1-os-nginx-corp.qa.corp.evbg.io';
    public static STAGE_CORP_INGRESS = 'https://stage-us-us-east-1-0-os-nginx-corp.stage.corp.evbg.io';
    public static PRODUS_CORP_INGRESS = 'https://prod-us-us-east-1-0-os-nginx-corp.prod.corp.evbg.io';
    public static PRODEU_CORP_INGRESS = 'https://prod-eu-ebs-eks1-os-nginx-corp.evbg.io';

    getCorpIngress(env: string) {
        switch (env) {
            case 'dev3':
                return Urls.DEV3_CORP_INGRESS;
            case 'qa1':
                return Urls.QA1_CORP_INGRESS;
            case 'stage':
                return Urls.STAGE_CORP_INGRESS;
            case 'produs':
                return Urls.PRODUS_CORP_INGRESS;
            case 'prodeu':
                return Urls.PRODEU_CORP_INGRESS;
            default:
                console.log("Defaulting corp ingress to dev3");
                return Urls.DEV3_CORP_INGRESS;
        }
    }

    buildJwtUrl(env: string) {
        return `${this.getCorpIngress(env)}/jwt/create`
    }

    buildMfaUrl(env: string) {
        return `${this.getCorpIngress(env)}/ebs-user-service/v1/users/mfa-code`
    }

    createJwtJson(username: string) {
        let json = {
            "userId": 0,
            "userName": `${username}`,
            "firstName": "",
            "lastName": "",
            "userEmail": "",
            "roleId": 1,
            "roleTemplate": "",
            "accountId": 1,
            "organizationId": 0,
            "clientIdentity": "USER",
            "timeZoneId": "Asia/Shanghai"
            }
        return json;
      }
  }
  
  export default Urls;
