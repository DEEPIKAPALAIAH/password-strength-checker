
pipeline {
    agent any

    options {
        disableConcurrentBuilds()
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Fetching source code from GitHub'
                checkout scm
            }
        }

        stage('Create Python Environment') {
            steps {
                bat 'python -m venv .venv'
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Flask and Pytest'
                bat '.venv\\Scripts\\python.exe -m pip install -r requirements.txt'
            }
        }

        stage('Run Automated Tests') {
            steps {
                echo 'Running all automated tests'
                bat '.venv\\Scripts\\python.exe -m pytest -v'
            }
        }

        stage('Build Complete') {
            steps {
                echo 'Application build completed successfully!'
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: All tests passed!'
        }
        failure {
            echo 'FAILURE: Check console output.'
        }
    }
}
