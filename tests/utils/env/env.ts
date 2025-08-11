import * as dotenv from 'dotenv'

export const getEnv = () => {

    dotenv.config({
        override: true,
        path: 'tests/utils/env/.env.qa'
    })

} 