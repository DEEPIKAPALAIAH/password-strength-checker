pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Getting project source code'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'python -m pip install pytest'
            }
        }

        stage('Run Automated Tests') {
            steps {
                bat 'python -m pytest -v'
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: All password checker tests passed!'
        }
        failure {
            echo 'FAILURE: Please check the test results.'
        }
    }
}
