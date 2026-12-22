# Security

Treat all public files, build constants and browser code as public. Review the PDF and metadata before release. Never include credentials or private phone numbers. Review any new external links. Do not pass terminal input to eval, a shell, a network endpoint or raw HTML.

Keep dependencies and official GitHub Actions current. Run npm audit and review fixes with tests. Protect main and the Pages environment. No personal access token is needed for deployment. Never execute untrusted pull requests under pull_request_target with privileged credentials.

Report vulnerabilities privately through GitHub's private vulnerability reporting feature when enabled, or contact the repository owner privately. Avoid public disclosure of sensitive details. Revoke exposed secrets immediately and investigate the affected builds.
