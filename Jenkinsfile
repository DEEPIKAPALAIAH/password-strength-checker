
pipeline {
    agent any

    stages {
        stage('Install Dependencies') {
            steps {
                echo 'Installing Flask and Pytest'
                bat 'python -m pip install -r requirements.txt'
            }
        }

        stage('Run Automated Tests') {
            steps {
                echo 'Running all automated tests'
                bat 'python -m pytest -v'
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
