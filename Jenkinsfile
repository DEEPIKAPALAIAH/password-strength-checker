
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
                echo 'Installing dependencies'
                bat '.venv\\Scripts\\python.exe -m pip install -r requirements.txt'
            }
        }

        stage('Run Automated Tests') {
            steps {
                echo 'Running automated tests'
                bat '.venv\\Scripts\\python.exe -m pytest -v'
            }
        }

        stage('Package Application') {
            steps {
                bat 'if not exist dist mkdir dist'
                bat 'powershell -Command "Compress-Archive -Path app.py, requirements.txt, templates, static -DestinationPath dist/password-strength-checker.zip -Force"'
                echo 'Application packaged successfully!'
            }
        }

        stage('Archive Artifact') {
            steps {
                archiveArtifacts artifacts: 'dist/password-strength-checker.zip', fingerprint: true
                echo 'ZIP artifact archived successfully!'
            }
        }

        stage('Deploy Application') {
            steps {
                echo 'Deploying Password Strength Checker'
                bat 'powershell -NoProfile -ExecutionPolicy Bypass -File deploy.ps1'
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: Tests passed, application packaged, archived and deployed!'
        }
        failure {
            echo 'FAILURE: Check console output.'
        }
    }
}
