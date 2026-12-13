pipeline {
    agent any

    tools {
        nodejs 'NodeJS-LTS'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out GitHub code'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing dependencies'
                sh 'npm ci'
            }
        }

        stage('Build') {
            steps {
                echo 'Building Node.js application'
                sh 'npm run build'
            }
        }

        stage('Unit Testing') {
            steps {
                echo 'Executing unit tests'
                sh 'npm test'
            }
        }

        stage('Package Creation') {
            steps {
                echo 'Creating npm package'
                sh 'npm pack'
            }
        }
    }

    post {
        success {
            archiveArtifacts artifacts: '*.tgz',
                fingerprint: true

            echo 'Package created successfully'
        }

        failure {
            echo 'Pipeline execution failed'
        }
    }
}
