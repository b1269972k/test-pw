// Setting up env. Pass EB_ENV as a process argv to use it.
// Run Example: EB_ENV=dev3 npm run tests -- --suite login
// Defaults to dev3 if passed in arguement is not in possibleEnv string.
let env = 'dev3';
const possibleEnvs = ['dev3', 'qa1', 'stage', 'produs', 'prodeu'];
if (process.env.EB_ENV != undefined && possibleEnvs.indexOf(process.env.EB_ENV.toLowerCase()) > -1) {
    env = process.env.EB_ENV.toLowerCase();
} else {
    console.log(`Environment variable was either undefined or not in the list of 
    \"dev3, qa1, stage, produs, or prodeu\". Defaulting to dev3.`);
}

export default env;

