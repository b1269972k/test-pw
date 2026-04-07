interface AutomationUser {
    username: string;
    password: string;
}

interface Data {
    [key: string]: {
        automation_user: AutomationUser;
    };
}

const dataObject: Data = {
    "dev3": {
        "automation_user": {
            "username": "cemp-selenium-dev3",
            "password": "123qwe!@#QWE"
        }
    },
    "qa1": {
        "automation_user": {
            "username": "cemp-selenium-qa1",
            "password": ""
        }
    },
    "produs": {
        "automation_user": {
            "username": "cemp-selenium-produs",
            "password": ""
        }
    },
    "prodeu": {
        "automation_user": {
            "username": "cemp-selenium-prodeu",
            "password": ""
        }
    }
};

function GetAutomationUser(env: string): AutomationUser {
    if (process.env.GITLAB?.toLowerCase() == 'true') {
        console.log(`Running gitlab user data.`);
        const gitlabUser: AutomationUser = {
            username: `${dataObject[env].automation_user.username}`,
            password: `${process.env.PASSWORD}`,
        };
        return gitlabUser;
    } else {
        console.log(`Running local user data.`);
        return dataObject[env].automation_user;
    }
}

export default GetAutomationUser;
