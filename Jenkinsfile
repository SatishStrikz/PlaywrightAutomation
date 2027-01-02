pipeline {
    agent any
    environment {
        CI = 'true'
    }
    stages {
        stage('Install') {
            steps {
                bat 'npm ci'
                bat 'npx playwright install chromium'
            }
        }
        stage('Test') {
            steps {
                script {
                    def status = bat(returnStatus: true, script: 'npx playwright test --project=chromium --workers=4')
                    if (status != 0) {
                        bat 'npx playwright test --project=chromium --last-failed --workers=1'
                    }
                }
            }
        }
    }
    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true
            emailext(
                to: 'your-ethereal-username@ethereal.email',
                subject: "${env.JOB_NAME} #${env.BUILD_NUMBER}: ${currentBuild.currentResult}",
                body: "Build result: ${currentBuild.currentResult}\nBuild link: ${env.BUILD_URL}",
                attachmentsPattern: 'playwright-report/index.html'
            )
        }
    }
}