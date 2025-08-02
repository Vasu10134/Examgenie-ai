export const examPapers = [
    {
        "_id": {
            "$oid": "6889b87e249e153034160cfd"
        },
        "set_id": "e3d93d6e-d18b-490e-a5ed-46a4cec82c34",
        "exam_id": "f5dffec1-9f67-4271-ad62-fd2df912900f",
        "set_number": 1,
        "difficulty_level": "easy",
        "topic": "AWS Certified Developer Associate",
        "version": "DVA-C02",
        "questions": [
            {
                "question_id": "0a9ee36b-f5d1-4a6c-bdaa-eb53cf2c3a3f",
                "domain": "security",
                "type" : "multiple-choice",
                "task": "Implement authentication and authorization for AWS services and applications",
                "question": "Your Lambda function needs access to a specific S3 bucket.  What's the most secure way to grant this access?",
                "options": [
                    "A. Give the Lambda function full administrator access.",
                    "B. Create an IAM user with S3 access and provide the credentials to the Lambda function.",
                    "C. Create an IAM role for the Lambda function with only the necessary S3 permissions.",
                    "D. Embed the AWS access key and secret key directly in the Lambda function code."
                ],
                "correct_answer": "C. Create an IAM role for the Lambda function with only the necessary S3 permissions.",
                "explanation": "Using an IAM role adheres to the principle of least privilege and avoids the need to manage credentials directly.",
                "difficulty": "easy",
                "aws_services": [
                    "IAM",
                    "Lambda",
                    "S3"
                ],
                "option_explanations": [
                    {
                        "option": "A. Give the Lambda function full administrator access.",
                        "explanation": "This grants excessive permissions and is a security risk.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Create an IAM user with S3 access and provide the credentials to the Lambda function.",
                        "explanation": "This is insecure; credentials should never be hardcoded.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Create an IAM role for the Lambda function with only the necessary S3 permissions.",
                        "explanation": "This is the most secure approach using least privilege.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Embed the AWS access key and secret key directly in the Lambda function code.",
                        "explanation": "Extremely insecure; never hardcode credentials.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "174b7b0c-8954-455f-9298-841afe4eab04",
                "domain": "deployment",
                "type" : "multiple-choice",
                "task": "Troubleshooting and Optimization",
                "question": "You have a CodePipeline pipeline that deploys your application to an AWS Elastic Beanstalk environment. After a deployment, the application fails to start. What is the first step you should take to troubleshoot this issue?",
                "options": [
                    "A. Check the CloudWatch Logs for your Beanstalk environment",
                    "B. Recreate the Elastic Beanstalk environment.",
                    "C. Immediately roll back the deployment.",
                    "D. Contact AWS Support."
                ],
                "correct_answer": "A. Check the CloudWatch Logs for your Beanstalk environment",
                "explanation": "Checking the logs provides the most direct insight into the reason for the application failure.",
                "difficulty": "easy",
                "aws_services": [
                    "CodePipeline",
                    "Elastic Beanstalk",
                    "CloudWatch"
                ],
                "option_explanations": [
                    {
                        "option": "A. Check the CloudWatch Logs for your Beanstalk environment",
                        "explanation": "This allows for targeted troubleshooting based on the specific errors encountered.",
                        "is_correct": true
                    },
                    {
                        "option": "B. Recreate the Elastic Beanstalk environment.",
                        "explanation": "This is a drastic step and should be done only after investigation.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Immediately roll back the deployment.",
                        "explanation": "Rollback should be done after understanding the cause of failure.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Contact AWS Support.",
                        "explanation": "Support should be contacted as a last resort if the issue is unresolved.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "8f074cf9-71e7-4e54-8fbe-66d844733cb5",
                "domain": "deployment",
                "type" : "multiple-choice",
                "task": "Prepare application artifacts for deployment",
                "question": "What is the primary benefit of using a declarative approach to infrastructure management, such as with CloudFormation?",
                "options": [
                    "A. Increased development speed",
                    "B. Improved security",
                    "C. Easier rollback and version control",
                    "D. Reduced cost"
                ],
                "correct_answer": "C. Easier rollback and version control",
                "explanation": "Declarative infrastructure makes it easy to track changes and roll back to previous states.",
                "difficulty": "easy",
                "aws_services": [
                    "CloudFormation"
                ],
                "option_explanations": [
                    {
                        "option": "A. Increased development speed",
                        "explanation": "It can contribute to speed, but version control is more central.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Improved security",
                        "explanation": "Security is not the primary benefit of declarative infrastructure itself.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Easier rollback and version control",
                        "explanation": "This is a key advantage of declarative approaches like CloudFormation.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Reduced cost",
                        "explanation": "Cost reduction can be a result, but it's not the core benefit.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "b390dd2e-5563-47b4-bf6d-c2719a869f9d",
                "domain": "deployment",
                "type" : "multiple-choice",
                "task": "Prepare application artifacts for deployment",
                "question": "Which AWS service is best suited for managing and provisioning infrastructure as code (IaC) using JSON or YAML templates?",
                "options": [
                    "A. AWS Lambda",
                    "B. AWS CodeDeploy",
                    "C. AWS CloudFormation",
                    "D. AWS S3"
                ],
                "correct_answer": "C. AWS CloudFormation",
                "explanation": "AWS CloudFormation allows you to model and provision AWS infrastructure using declarative templates.  It manages the entire lifecycle of the infrastructure.",
                "difficulty": "easy",
                "aws_services": [
                    "CloudFormation"
                ],
                "option_explanations": [
                    {
                        "option": "A. AWS Lambda",
                        "explanation": "Lambda is a serverless compute service, not for infrastructure provisioning.",
                        "is_correct": false
                    },
                    {
                        "option": "B. AWS CodeDeploy",
                        "explanation": "CodeDeploy deploys applications, not infrastructure.",
                        "is_correct": false
                    },
                    {
                        "option": "C. AWS CloudFormation",
                        "explanation": "CloudFormation is specifically designed for IaC using declarative templates.",
                        "is_correct": true
                    },
                    {
                        "option": "D. AWS S3",
                        "explanation": "S3 is object storage, not for infrastructure provisioning.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "d09ebc65-7a1f-49af-b5de-8135284062fa",
                "domain": "deployment",
                "type" : "multiple-choice",
                "task": "Deploy code using AWS CI/CD services",
                "question": "Which AWS service is primarily used for automating the deployment process?",
                "options": [
                    "A. AWS S3",
                    "B. AWS CodeDeploy",
                    "C. AWS Lambda",
                    "D. AWS CloudWatch"
                ],
                "correct_answer": "B. AWS CodeDeploy",
                "explanation": "CodeDeploy automates application deployments to various compute services.",
                "difficulty": "easy",
                "aws_services": [
                    "CodeDeploy"
                ],
                "option_explanations": [
                    {
                        "option": "A. AWS S3",
                        "explanation": "S3 is object storage.",
                        "is_correct": false
                    },
                    {
                        "option": "B. AWS CodeDeploy",
                        "explanation": "CodeDeploy is specifically for automated deployments.",
                        "is_correct": true
                    },
                    {
                        "option": "C. AWS Lambda",
                        "explanation": "Lambda is a serverless compute service.",
                        "is_correct": false
                    },
                    {
                        "option": "D. AWS CloudWatch",
                        "explanation": "CloudWatch is a monitoring service.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "339776f5-a356-4134-a5a1-14b11f6be59a",
                "domain": "deployment",
                "type" : "multiple-choice",
                "task": "Prepare application artifacts for deployment",
                "question": "What is the primary purpose of a CodeBuild project in an AWS CI/CD pipeline?",
                "options": [
                    "A. To deploy code to EC2 instances",
                    "B. To manage the deployment pipeline itself",
                    "C. To compile, test, and package application code",
                    "D. To store application artifacts"
                ],
                "correct_answer": "C. To compile, test, and package application code",
                "explanation": "CodeBuild automates the build process, including compilation, testing, and packaging of application code.",
                "difficulty": "easy",
                "aws_services": [
                    "CodeBuild"
                ],
                "option_explanations": [
                    {
                        "option": "A. To deploy code to EC2 instances",
                        "explanation": "CodeDeploy handles deployment.",
                        "is_correct": false
                    },
                    {
                        "option": "B. To manage the deployment pipeline itself",
                        "explanation": "CodePipeline manages the pipeline.",
                        "is_correct": false
                    },
                    {
                        "option": "C. To compile, test, and package application code",
                        "explanation": "This is the core function of CodeBuild.",
                        "is_correct": true
                    },
                    {
                        "option": "D. To store application artifacts",
                        "explanation": "S3 or other storage services handle artifact storage.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "fa478304-c487-49dd-8bb2-ef7422185442",
                "domain": "development",
                "type" : "multiple-choice",
                "task": "Develop code for AWS Lambda",
                "question": "You're building a microservice architecture using AWS Lambda.  Each Lambda function needs to asynchronously trigger another Lambda function after completing its task. Which AWS service is BEST suited for this inter-service communication?",
                "options": [
                    "A. Amazon S3",
                    "B. Amazon SNS",
                    "C. Amazon SQS",
                    "D. Amazon Kinesis"
                ],
                "correct_answer": "C. Amazon SQS",
                "explanation": "Amazon SQS is a message queuing service ideal for asynchronous communication between microservices.  It provides reliable message delivery and decoupling of services. SNS is suitable for fan-out pub/sub, but SQS offers better reliability for point-to-point communication within a microservice architecture. S3 is for object storage and Kinesis for streaming data.",
                "difficulty": "easy",
                "aws_services": [
                    "Lambda",
                    "SQS",
                    "SNS",
                    "S3",
                    "Kinesis"
                ],
                "option_explanations": [
                    {
                        "option": "A. Amazon S3",
                        "explanation": "S3 is object storage, not suitable for inter-service communication.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Amazon SNS",
                        "explanation": "SNS is suitable for pub/sub, but SQS is better for point-to-point messaging in microservices.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Amazon SQS",
                        "explanation": "SQS is a robust message queue service perfect for asynchronous communication between microservices.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Amazon Kinesis",
                        "explanation": "Kinesis is for streaming data; not ideal for simple inter-service messaging.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "51f7356a-9175-41d2-a393-fe496dce5011",
                "domain": "development",
                "type" : "multiple-choice",
                "task": "Manage sensitive data in application code",
                "question": "Which AWS service allows you to securely store and manage encryption keys?",
                "options": [
                    "A. AWS S3",
                    "B. AWS KMS",
                    "C. AWS IAM",
                    "D. AWS CloudWatch"
                ],
                "correct_answer": "B. AWS KMS",
                "explanation": "AWS Key Management Service (KMS) is a managed service that allows you to create and control the encryption keys used to encrypt your data.",
                "difficulty": "easy",
                "aws_services": [
                    "KMS"
                ],
                "option_explanations": [
                    {
                        "option": "A. AWS S3",
                        "explanation": "S3 is object storage, not a key management service.",
                        "is_correct": false
                    },
                    {
                        "option": "B. AWS KMS",
                        "explanation": "KMS is specifically designed for key management.",
                        "is_correct": true
                    },
                    {
                        "option": "C. AWS IAM",
                        "explanation": "IAM manages identities and permissions, not encryption keys.",
                        "is_correct": false
                    },
                    {
                        "option": "D. AWS CloudWatch",
                        "explanation": "CloudWatch is for monitoring and logging.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "322f040c-012d-4a1c-9fd3-c8392c28e480",
                "domain": "troubleshooting",
                "type" : "multiple-choice",
                "task": "Optimize applications by using AWS services and features",
                "question": "You're using CloudWatch Logs to monitor your application.  Logs are becoming difficult to manage due to their volume. Which feature of CloudWatch Logs can help reduce storage costs and improve analysis?",
                "options": [
                    "A. CloudWatch Metrics",
                    "B. CloudWatch Events",
                    "C. CloudWatch Log Insights",
                    "D. CloudWatch Log Groups and Log Streams"
                ],
                "correct_answer": "C. CloudWatch Log Insights",
                "explanation": "CloudWatch Log Insights allows querying and filtering of log data, enabling the reduction of irrelevant data and focusing on critical information, thus optimizing storage and improving analysis.",
                "difficulty": "easy",
                "aws_services": [
                    "CloudWatch"
                ],
                "option_explanations": [
                    {
                        "option": "A. CloudWatch Metrics",
                        "explanation": "CloudWatch Metrics tracks numerical data, not log events.",
                        "is_correct": false
                    },
                    {
                        "option": "B. CloudWatch Events",
                        "explanation": "CloudWatch Events processes events, not log data directly.",
                        "is_correct": false
                    },
                    {
                        "option": "C. CloudWatch Log Insights",
                        "explanation": "This service allows for filtering and querying log data to reduce storage and improve analysis.",
                        "is_correct": true
                    },
                    {
                        "option": "D. CloudWatch Log Groups and Log Streams",
                        "explanation": "These are organizational components, not solutions for log volume management.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "fde06d19-f94c-4ed8-bb39-393e151e1086",
                "domain": "development",
                "type" : "multiple-choice",
                "task": "Deploy code using AWS CI/CD services",
                "question": "You need to deploy your application code to multiple EC2 instances. Which AWS service helps automate this process?",
                "options": [
                    "A. AWS CodePipeline",
                    "B. AWS CodeBuild",
                    "C. AWS CodeDeploy",
                    "D. AWS CloudFormation"
                ],
                "correct_answer": "C. AWS CodeDeploy",
                "explanation": "CodeDeploy automates the deployment of code to EC2 instances, on-premises servers, or AWS Lambda.",
                "difficulty": "easy",
                "aws_services": [
                    "CodeDeploy"
                ],
                "option_explanations": [
                    {
                        "option": "A. AWS CodePipeline",
                        "explanation": "CodePipeline orchestrates the CI/CD pipeline but doesn't directly deploy to EC2 instances.",
                        "is_correct": false
                    },
                    {
                        "option": "B. AWS CodeBuild",
                        "explanation": "CodeBuild compiles and builds the application code.",
                        "is_correct": false
                    },
                    {
                        "option": "C. AWS CodeDeploy",
                        "explanation": "CodeDeploy handles the deployment to various targets, including EC2 instances.",
                        "is_correct": true
                    },
                    {
                        "option": "D. AWS CloudFormation",
                        "explanation": "CloudFormation is for infrastructure management.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "b7bdc4eb-178a-47ff-8f31-ea0fd9f4b002",
                "domain": "security",
                "type" : "multiple-choice",
                "task": "Manage sensitive data in application code",
                "question": "Your application needs to securely store database credentials. Which AWS service is the most appropriate choice?",
                "options": [
                    "A. Amazon S3",
                    "B. AWS KMS",
                    "C. AWS Secrets Manager",
                    "D. Amazon DynamoDB"
                ],
                "correct_answer": "C. AWS Secrets Manager",
                "explanation": "AWS Secrets Manager is specifically designed for securely storing and managing sensitive data like database credentials.",
                "difficulty": "easy",
                "aws_services": [
                    "Secrets Manager"
                ],
                "option_explanations": [
                    {
                        "option": "A. Amazon S3",
                        "explanation": "S3 is object storage, not ideal for managing secrets.",
                        "is_correct": false
                    },
                    {
                        "option": "B. AWS KMS",
                        "explanation": "KMS manages encryption keys, not secrets themselves.",
                        "is_correct": false
                    },
                    {
                        "option": "C. AWS Secrets Manager",
                        "explanation": "Secrets Manager is built for secure secret management.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Amazon DynamoDB",
                        "explanation": "DynamoDB is a NoSQL database, not a secrets management service.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "c8e24e08-f560-4559-8231-5b0bd11ac7e2",
                "domain": "development",
                "type" : "multiple-choice",
                "task": "Develop code for AWS Lambda",
                "question": "You are developing a Lambda function that needs to access an RDS database. What is the recommended approach to grant the Lambda function access to the database?",
                "options": [
                    "A.  Grant the Lambda function direct access to the RDS instance using an IAM user.",
                    "B. Create an IAM role for the Lambda function and grant it access to the RDS instance.",
                    "C.  Hardcode the database credentials into the Lambda function code.",
                    "D.  Use an API Gateway to act as an intermediary between the Lambda function and the RDS instance."
                ],
                "correct_answer": "B. Create an IAM role for the Lambda function and grant it access to the RDS instance.",
                "explanation": "Using IAM roles is the most secure method; it avoids hardcoding credentials and allows for fine-grained access control.",
                "difficulty": "easy",
                "aws_services": [
                    "Lambda",
                    "RDS",
                    "IAM"
                ],
                "option_explanations": [
                    {
                        "option": "A. Grant the Lambda function direct access to the RDS instance using an IAM user.",
                        "explanation": "Less secure than using an IAM role.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Create an IAM role for the Lambda function and grant it access to the RDS instance.",
                        "explanation": "This is the recommended secure approach.",
                        "is_correct": true
                    },
                    {
                        "option": "C. Hardcode the database credentials into the Lambda function code.",
                        "explanation": "Extremely insecure practice.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Use an API Gateway to act as an intermediary between the Lambda function and the RDS instance.",
                        "explanation": "Adding unnecessary complexity for this scenario.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "a6166cce-dbf6-428b-98f0-15b86270511d",
                "domain": "security",
                "type" : "multiple-choice",
                "task": "Manage sensitive data in application code",
                "question": "What AWS service can be used to rotate secrets automatically?",
                "options": [
                    "A. IAM",
                    "B. KMS",
                    "C. Secrets Manager",
                    "D. Cognito"
                ],
                "correct_answer": "C. Secrets Manager",
                "explanation": "AWS Secrets Manager has built-in features for automatic rotation of secrets.",
                "difficulty": "easy",
                "aws_services": [
                    "Secrets Manager"
                ],
                "option_explanations": [
                    {
                        "option": "A. IAM",
                        "explanation": "IAM manages identities and access, not secrets rotation.",
                        "is_correct": false
                    },
                    {
                        "option": "B. KMS",
                        "explanation": "KMS manages encryption keys, not secrets.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Secrets Manager",
                        "explanation": "Secrets Manager provides automated secret rotation.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Cognito",
                        "explanation": "Cognito handles user authentication, not secret management.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "25ea7ec8-f726-42ff-ad8c-467c9e790536",
                "domain": "troubleshooting",
                "type": "multiple-choice",
                "task": "Assist in root cause analysis",
                "question": "Which AWS service provides detailed information about API calls made to your AWS resources?",
                "options": [
                    "A. CloudWatch",
                    "B. X-Ray",
                    "C. CloudTrail",
                    "D. Config"
                ],
                "correct_answer": "C. CloudTrail",
                "explanation": "CloudTrail provides a log of API calls made within your AWS account, allowing you to track who made changes and when.",
                "difficulty": "easy",
                "aws_services": [
                    "CloudTrail"
                ],
                "option_explanations": [
                    {
                        "option": "A. CloudWatch",
                        "explanation": "CloudWatch monitors metrics and logs, but not API calls directly.",
                        "is_correct": false
                    },
                    {
                        "option": "B. X-Ray",
                        "explanation": "X-Ray traces application requests, not API calls made to AWS services.",
                        "is_correct": false
                    },
                    {
                        "option": "C. CloudTrail",
                        "explanation": "CloudTrail specifically logs API calls to AWS services.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Config",
                        "explanation": "Config tracks configuration changes, not API calls.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "028f08f5-e699-44cc-871e-42a72092d1e9",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Develop code for AWS Lambda",
                "question": "You are developing a serverless application using AWS Lambda and API Gateway.  The Lambda function needs to access data stored in an Amazon S3 bucket. What is the MOST efficient and secure way to grant the Lambda function the necessary permissions?",
                "options": [
                    "A. Add the Lambda function's execution role to the S3 bucket's owner account.",
                    "B. Create an IAM user with S3 access and provide its credentials to the Lambda function.",
                    "C. Grant the Lambda function's execution role an IAM policy allowing access to the specific S3 bucket.",
                    "D. Make the S3 bucket publicly accessible."
                ],
                "correct_answer": "C. Grant the Lambda function's execution role an IAM policy allowing access to the specific S3 bucket.",
                "explanation": "Option C is the most secure and efficient approach.  It adheres to the principle of least privilege by granting only the necessary permissions to the Lambda function's execution role.  Options A and B are insecure; Option A grants excessive privileges, while B involves managing and securely storing user credentials within the code, which is highly discouraged. Option D is highly insecure, exposing data publicly.",
                "difficulty": "easy",
                "aws_services": [
                    "Lambda",
                    "API Gateway",
                    "S3",
                    "IAM"
                ],
                "option_explanations": [
                    {
                        "option": "A. Add the Lambda function's execution role to the S3 bucket's owner account.",
                        "explanation": "This grants excessive permissions and violates the principle of least privilege.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Create an IAM user with S3 access and provide its credentials to the Lambda function.",
                        "explanation": "This is highly insecure; hardcoding credentials in code is a significant security risk.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Grant the Lambda function's execution role an IAM policy allowing access to the specific S3 bucket.",
                        "explanation": "This is the best practice; it uses IAM roles to grant least privilege access securely.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Make the S3 bucket publicly accessible.",
                        "explanation": "This is extremely insecure and exposes data to unauthorized access.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "7ee3c96e-0c0b-4b01-85d9-f4f7f0a7d272",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Develop code for applications hosted on AWS",
                "question": "You are building a serverless application using AWS Lambda and API Gateway.  Which of the following is the MOST efficient way to handle authentication for API requests?",
                "options": [
                    "A.  Implement custom authentication logic within the Lambda function.",
                    "B. Use AWS Cognito User Pools with API Gateway's Authorizer.",
                    "C.  Use IAM roles directly with API Gateway.",
                    "D.  Store API keys in the Lambda function's environment variables."
                ],
                "correct_answer": "B. Use AWS Cognito User Pools with API Gateway's Authorizer.",
                "explanation": "Cognito User Pools provide a managed authentication service that integrates seamlessly with API Gateway.  This is more efficient and secure than custom solutions. IAM roles are for granting access to AWS services, not for user authentication. Storing API keys in environment variables is insecure.",
                "difficulty": "easy",
                "aws_services": [
                    "API Gateway",
                    "Lambda",
                    "Cognito"
                ],
                "option_explanations": [
                    {
                        "option": "A. Implement custom authentication logic within the Lambda function.",
                        "explanation": "While possible, this is less efficient and more prone to errors than using a managed service like Cognito.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Use AWS Cognito User Pools with API Gateway's Authorizer.",
                        "explanation": "This is the best practice for secure and efficient user authentication with API Gateway.",
                        "is_correct": true
                    },
                    {
                        "option": "C. Use IAM roles directly with API Gateway.",
                        "explanation": "IAM roles are for granting permissions to AWS services, not for user authentication.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Store API keys in the Lambda function's environment variables.",
                        "explanation": "Storing API keys directly in code is a serious security risk.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "6c0268b6-445b-4386-93b5-de684a17fae9",
                "domain": "security",
                "type": "multiple-choice",
                "task": "Implement authentication and authorization for AWS services and applications",
                "question": "You're building a web application that requires user authentication.  Which AWS service is best for managing user identities and providing secure authentication?",
                "options": [
                    "A. IAM",
                    "B. KMS",
                    "C. Cognito",
                    "D. Secrets Manager"
                ],
                "correct_answer": "C. Cognito",
                "explanation": "Amazon Cognito is a managed service specifically designed for user authentication and authorization.",
                "difficulty": "easy",
                "aws_services": [
                    "Cognito"
                ],
                "option_explanations": [
                    {
                        "option": "A. IAM",
                        "explanation": "IAM manages user access to AWS resources, but not end-user authentication for applications.",
                        "is_correct": false
                    },
                    {
                        "option": "B. KMS",
                        "explanation": "KMS manages encryption keys.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Cognito",
                        "explanation": "Cognito is a fully managed service for user authentication and authorization.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Secrets Manager",
                        "explanation": "Secrets Manager manages application secrets, not user identities.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "1d2e84c6-382e-4255-85ef-6ae5dc37e9ca",
                "domain": "deployment",
                "type": "multiple-choice",
                "task": "Deploy code using AWS CI/CD services",
                "question": "Which deployment strategy involves deploying a new version of your application alongside the existing version, gradually shifting traffic to the new version?",
                "options": [
                    "A. Blue/Green deployment",
                    "B. Canary deployment",
                    "C. Rolling deployment",
                    "D. All of the above"
                ],
                "correct_answer": "B. Canary deployment",
                "explanation": "Canary deployments gradually roll out new versions to a subset of users before a full rollout.",
                "difficulty": "easy",
                "aws_services": [
                    "CodeDeploy",
                    "Elastic Load Balancing"
                ],
                "option_explanations": [
                    {
                        "option": "A. Blue/Green deployment",
                        "explanation": "Blue/Green deploys a new version entirely, then switches traffic.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Canary deployment",
                        "explanation": "Canary deployments gradually shift traffic to the new version.",
                        "is_correct": true
                    },
                    {
                        "option": "C. Rolling deployment",
                        "explanation": "Rolling deployments update instances one by one.",
                        "is_correct": false
                    },
                    {
                        "option": "D. All of the above",
                        "explanation": "While related, they are distinct deployment strategies.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "ef808672-92df-4fc7-afa5-a57132d1af16",
                "domain": "security",
                "type": "multiple-choice",
                "task": "Implement encryption using AWS services",
                "question": "You're using Amazon S3 to store sensitive data. What is the recommended approach to encrypt data at rest in S3?",
                "options": [
                    "A. Encrypt data client-side before uploading to S3.",
                    "B. Rely on S3's default encryption settings.",
                    "C. Use Server-Side Encryption (SSE) with AWS KMS-managed keys.",
                    "D. Don't encrypt; S3 is secure enough."
                ],
                "correct_answer": "C. Use Server-Side Encryption (SSE) with AWS KMS-managed keys.",
                "explanation": "This provides strong encryption managed by AWS KMS, recommended for sensitive data.",
                "difficulty": "easy",
                "aws_services": [
                    "S3",
                    "KMS"
                ],
                "option_explanations": [
                    {
                        "option": "A. Encrypt data client-side before uploading to S3.",
                        "explanation": "While this adds a layer of security, server-side encryption is preferred for comprehensive protection.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Rely on S3's default encryption settings.",
                        "explanation": "Default settings might not offer the same level of control and security as KMS-managed keys.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Use Server-Side Encryption (SSE) with AWS KMS-managed keys.",
                        "explanation": "This offers the highest level of security and control for data at rest.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Don't encrypt; S3 is secure enough.",
                        "explanation": "This is incorrect; encryption is crucial for sensitive data in S3.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "c189a214-78b4-43d1-9007-68d8bf211350",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Develop code for applications hosted on AWS",
                "question": "What is the primary purpose of AWS Step Functions?",
                "options": [
                    "A.  To manage and orchestrate microservices.",
                    "B.  To process large volumes of streaming data.",
                    "C. To deploy and manage containerized applications.",
                    "D. To store and retrieve user session data."
                ],
                "correct_answer": "A. To manage and orchestrate microservices.",
                "explanation": "Step Functions is a serverless orchestration service used to coordinate different AWS services and microservices in a workflow.",
                "difficulty": "easy",
                "aws_services": [
                    "Step Functions"
                ],
                "option_explanations": [
                    {
                        "option": "A. To manage and orchestrate microservices.",
                        "explanation": "Correct: Step Functions is designed for orchestrating workflows.",
                        "is_correct": true
                    },
                    {
                        "option": "B. To process large volumes of streaming data.",
                        "explanation": "Incorrect: That's the purpose of Kinesis or similar services.",
                        "is_correct": false
                    },
                    {
                        "option": "C. To deploy and manage containerized applications.",
                        "explanation": "Incorrect: ECS or EKS handle containerized deployments.",
                        "is_correct": false
                    },
                    {
                        "option": "D. To store and retrieve user session data.",
                        "explanation": "Incorrect: DynamoDB is better suited for this.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "46081b52-4d7a-42d4-b876-2b34dbb51cc6",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Use data stores in application development",
                "question": "You are using Amazon SQS.  Which messaging model does SQS utilize?",
                "options": [
                    "A. Publish/Subscribe",
                    "B. Point-to-Point",
                    "C. Request/Response",
                    "D.  Event-driven"
                ],
                "correct_answer": "B. Point-to-Point",
                "explanation": "SQS uses a point-to-point messaging model where each message is delivered to exactly one consumer.",
                "difficulty": "easy",
                "aws_services": [
                    "SQS"
                ],
                "option_explanations": [
                    {
                        "option": "A. Publish/Subscribe",
                        "explanation": "This model is used by SNS.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Point-to-Point",
                        "explanation": "Correct. SQS uses point-to-point messaging.",
                        "is_correct": true
                    },
                    {
                        "option": "C. Request/Response",
                        "explanation": "This is a different architectural pattern.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Event-driven",
                        "explanation": "While SQS is used in event-driven architectures, it's not its messaging model.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "d815fc29-0c8b-469d-9be4-cb3123449783",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Develop code for AWS Lambda",
                "question": "You're building a Lambda function that processes images uploaded to S3.  What is the best way to trigger the Lambda function when a new image is uploaded?",
                "options": [
                    "A. Use a cron job to periodically check S3.",
                    "B. Use S3 Event Notifications.",
                    "C. Poll the S3 API from within the Lambda function.",
                    "D. Use Amazon SNS to manually trigger the function."
                ],
                "correct_answer": "B. Use S3 Event Notifications.",
                "explanation": "S3 Event Notifications are the most efficient and cost-effective way to trigger a Lambda function upon object creation in S3.",
                "difficulty": "easy",
                "aws_services": [
                    "Lambda",
                    "S3"
                ],
                "option_explanations": [
                    {
                        "option": "A. Use a cron job to periodically check S3.",
                        "explanation": "Inefficient and costly; constantly polling S3.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Use S3 Event Notifications.",
                        "explanation": "This is the most efficient and scalable method.",
                        "is_correct": true
                    },
                    {
                        "option": "C. Poll the S3 API from within the Lambda function.",
                        "explanation": "Inefficient and costly; constantly polling S3.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Use Amazon SNS to manually trigger the function.",
                        "explanation": "Requires additional complexity and manual intervention.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "33fbdbda-749c-4d62-bd66-678894fe01c0",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Develop code for applications hosted on AWS",
                "question": "You are building a microservices architecture. Which service is best for managing asynchronous communication between your microservices?",
                "options": [
                    "A. Amazon S3",
                    "B. Amazon SNS",
                    "C. Amazon SQS",
                    "D. Amazon DynamoDB"
                ],
                "correct_answer": "C. Amazon SQS",
                "explanation": "SQS provides a reliable and scalable queuing service for asynchronous communication between microservices.",
                "difficulty": "easy",
                "aws_services": [
                    "SQS"
                ],
                "option_explanations": [
                    {
                        "option": "A. Amazon S3",
                        "explanation": "Object storage, not for messaging.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Amazon SNS",
                        "explanation": "Pub/sub, suitable for broadcasting but not ideal for all microservice communication.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Amazon SQS",
                        "explanation": "Queuing service for reliable asynchronous communication.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Amazon DynamoDB",
                        "explanation": "NoSQL database, not for messaging.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "2a9233f5-5cd5-493b-8363-5f59d6168728",
                "domain": "deployment",
                "type": "multiple-choice",
                "task": "Test applications in development environments",
                "question": "You are using AWS CodeDeploy to deploy your application to an EC2 instance.  After deployment, you notice the application is not running. What tool would be MOST helpful in troubleshooting this issue?",
                "options": [
                    "A. AWS CloudFormation",
                    "B. AWS CloudWatch Logs",
                    "C. AWS S3",
                    "D. AWS KMS"
                ],
                "correct_answer": "B. AWS CloudWatch Logs",
                "explanation": "CloudWatch Logs will show logs generated by your application, providing clues about the failure.",
                "difficulty": "easy",
                "aws_services": [
                    "CodeDeploy",
                    "CloudWatch",
                    "EC2"
                ],
                "option_explanations": [
                    {
                        "option": "A. AWS CloudFormation",
                        "explanation": "CloudFormation manages infrastructure, not application logs.",
                        "is_correct": false
                    },
                    {
                        "option": "B. AWS CloudWatch Logs",
                        "explanation": "CloudWatch Logs will capture the application's output and errors.",
                        "is_correct": true
                    },
                    {
                        "option": "C. AWS S3",
                        "explanation": "S3 is for object storage.",
                        "is_correct": false
                    },
                    {
                        "option": "D. AWS KMS",
                        "explanation": "KMS manages encryption keys.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "13a399c8-65b5-489d-9652-3ea51cb4cc79",
                "domain": "deployment",
                "type": "multiple-choice",
                "task": "Deploy code using AWS CI/CD services",
                "question": "You need to perform a blue/green deployment of your application. Which AWS service is MOST suitable for managing the traffic routing during the deployment?",
                "options": [
                    "A. AWS SQS",
                    "B. AWS Elastic Load Balancing (ELB)",
                    "C. AWS DynamoDB",
                    "D. AWS Kinesis"
                ],
                "correct_answer": "B. AWS Elastic Load Balancing (ELB)",
                "explanation": "ELB allows you to route traffic to different versions of your application (blue and green) and easily switch between them.",
                "difficulty": "easy",
                "aws_services": [
                    "Elastic Load Balancing"
                ],
                "option_explanations": [
                    {
                        "option": "A. AWS SQS",
                        "explanation": "SQS is a message queue service, not for traffic routing.",
                        "is_correct": false
                    },
                    {
                        "option": "B. AWS Elastic Load Balancing (ELB)",
                        "explanation": "ELB is ideal for managing traffic routing during blue/green deployments.",
                        "is_correct": true
                    },
                    {
                        "option": "C. AWS DynamoDB",
                        "explanation": "DynamoDB is a NoSQL database, not for traffic routing.",
                        "is_correct": false
                    },
                    {
                        "option": "D. AWS Kinesis",
                        "explanation": "Kinesis is a streaming data service, not for traffic routing.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "635c8863-1e13-4158-bef1-cd6d80eac336",
                "domain": "troubleshooting",
                "type": "multiple-choice",
                "task": "Assist in root cause analysis",
                "question": "Your application uses SQS. You notice messages are not being processed efficiently.  Which CloudWatch metric should you check FIRST to understand the queue's performance?",
                "options": [
                    "A. ApproximateAgeOfOldestMessage",
                    "B. ApproximateNumberOfMessages",
                    "C. NumberOfMessagesSent",
                    "D. NumberOfMessagesReceived"
                ],
                "correct_answer": "A. ApproximateAgeOfOldestMessage",
                "explanation": "The age of the oldest message is a key indicator of processing delays in an SQS queue.  A high value suggests messages are waiting too long to be processed.",
                "difficulty": "easy",
                "aws_services": [
                    "SQS",
                    "CloudWatch"
                ],
                "option_explanations": [
                    {
                        "option": "A. ApproximateAgeOfOldestMessage",
                        "explanation": "This directly reflects the queue's processing efficiency.",
                        "is_correct": true
                    },
                    {
                        "option": "B. ApproximateNumberOfMessages",
                        "explanation": "The number of messages is not a direct indicator of processing efficiency. A large queue might be fine if processed promptly.",
                        "is_correct": false
                    },
                    {
                        "option": "C. NumberOfMessagesSent",
                        "explanation": "This reflects send rate, not processing efficiency.",
                        "is_correct": false
                    },
                    {
                        "option": "D. NumberOfMessagesReceived",
                        "explanation": "This only reflects the number of messages received, not how quickly they are processed.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "164b5782-464c-4e5c-99a0-be2b4b11b220",
                "domain": "troubleshooting",
                "type": "multiple-choice",
                "task": "Instrument code for observability",
                "question": "You are troubleshooting a Lambda function that fails intermittently. CloudWatch logs show no obvious errors. What is a good next step to gain more detailed insights into the function's execution?",
                "options": [
                    "A. Increase the Lambda function's memory allocation",
                    "B. Enable CloudWatch X-Ray tracing for the function",
                    "C. Decrease the Lambda function's timeout",
                    "D. Redeploy the Lambda function"
                ],
                "correct_answer": "B. Enable CloudWatch X-Ray tracing for the function",
                "explanation": "X-Ray provides detailed tracing of function execution, identifying potential internal errors or bottlenecks not visible in standard CloudWatch logs.",
                "difficulty": "easy",
                "aws_services": [
                    "Lambda",
                    "CloudWatch",
                    "X-Ray"
                ],
                "option_explanations": [
                    {
                        "option": "A. Increase the Lambda function's memory allocation",
                        "explanation": "Increasing memory might solve some issues but doesn't directly help diagnose intermittent failures.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Enable CloudWatch X-Ray tracing for the function",
                        "explanation": "X-Ray offers detailed request tracing to pinpoint the source of intermittent failures.",
                        "is_correct": true
                    },
                    {
                        "option": "C. Decrease the Lambda function's timeout",
                        "explanation": "Decreasing the timeout will likely cause more errors, not fewer.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Redeploy the Lambda function",
                        "explanation": "Redeployment is a last resort if all other troubleshooting steps fail.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "91ac6e2a-3a2c-4d8f-a475-0a9f5d601d51",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Use data stores in application development",
                "question": "You're using DynamoDB. What is a recommended way to ensure your data is consistently backed up?",
                "options": [
                    "A. Manually download and store backups.",
                    "B. Use DynamoDB Streams and S3 for point-in-time recovery.",
                    "C. Rely on DynamoDB's built-in automatic backups.",
                    "D. Implement your own custom backup solution."
                ],
                "correct_answer": "C. Rely on DynamoDB's built-in automatic backups.",
                "explanation": "DynamoDB automatically creates backups which can be restored to a point in time. This is the most efficient solution.",
                "difficulty": "easy",
                "aws_services": [
                    "DynamoDB"
                ],
                "option_explanations": [
                    {
                        "option": "A. Manually download and store backups.",
                        "explanation": "Tedious and error-prone.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Use DynamoDB Streams and S3 for point-in-time recovery.",
                        "explanation": "Streams are for real-time data capture, not backup.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Rely on DynamoDB's built-in automatic backups.",
                        "explanation": "The easiest and most reliable approach.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Implement your own custom backup solution.",
                        "explanation": "Unnecessary; DynamoDB handles it automatically.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "028f8aac-9f63-4ac9-8d70-f8b213f474ec",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Use data stores in application development",
                "question": "You are developing an application that needs to store and retrieve user data efficiently. Which AWS service would be MOST appropriate for this, considering high scalability and low latency requirements?",
                "options": [
                    "A. Amazon S3",
                    "B. Amazon RDS (MySQL)",
                    "C. Amazon DynamoDB",
                    "D. Amazon ElastiCache"
                ],
                "correct_answer": "C. Amazon DynamoDB",
                "explanation": "DynamoDB is a NoSQL database service designed for high scalability and low latency.  It's ideal for applications requiring fast data access and high throughput.  S3 is object storage, RDS is a relational database (which can be slower), and ElastiCache is for caching.",
                "difficulty": "easy",
                "aws_services": [
                    "DynamoDB",
                    "S3",
                    "RDS",
                    "ElastiCache"
                ],
                "option_explanations": [
                    {
                        "option": "A. Amazon S3",
                        "explanation": "S3 is not optimized for low-latency data retrieval.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Amazon RDS (MySQL)",
                        "explanation": "RDS is a relational database; suitable for structured data but not always optimal for very high throughput and low latency.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Amazon DynamoDB",
                        "explanation": "DynamoDB is a NoSQL database ideal for high scalability and low latency requirements.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Amazon ElastiCache",
                        "explanation": "ElastiCache is a caching service, not a primary data store.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "90c666f6-4b0e-401e-87f2-b69a8e23339d",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Assist in a root cause analysis",
                "question": "What is the purpose of AWS X-Ray?",
                "options": [
                    "A. To encrypt data at rest",
                    "B. To monitor application performance and debug issues",
                    "C. To manage identity and access",
                    "D. To store and retrieve data"
                ],
                "correct_answer": "B. To monitor application performance and debug issues",
                "explanation": "X-Ray provides end-to-end tracing for application requests, helping to identify performance bottlenecks and debug errors.",
                "difficulty": "easy",
                "aws_services": [
                    "X-Ray"
                ],
                "option_explanations": [
                    {
                        "option": "A. To encrypt data at rest",
                        "explanation": "KMS is for encryption.",
                        "is_correct": false
                    },
                    {
                        "option": "B. To monitor application performance and debug issues",
                        "explanation": "X-Ray is designed for application performance monitoring and debugging.",
                        "is_correct": true
                    },
                    {
                        "option": "C. To manage identity and access",
                        "explanation": "IAM is for identity and access management.",
                        "is_correct": false
                    },
                    {
                        "option": "D. To store and retrieve data",
                        "explanation": "DynamoDB or S3 are for data storage.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "a79a3b42-7f22-465b-9ab4-6d46d6bcbc21",
                "domain": "troubleshooting",
                "type": "multiple-choice",
                "task": "Assist in root cause analysis",
                "question": "Your application uses an RDS MySQL instance. You are seeing slow query times. What is the BEST tool to identify slow queries within your RDS instance?",
                "options": [
                    "A. CloudWatch Logs",
                    "B. AWS X-Ray",
                    "C. RDS Performance Insights",
                    "D. Amazon CloudTrail"
                ],
                "correct_answer": "C. RDS Performance Insights",
                "explanation": "RDS Performance Insights provides detailed insights into database performance, including the identification of slow queries, allowing for optimization strategies.",
                "difficulty": "easy",
                "aws_services": [
                    "RDS",
                    "CloudWatch"
                ],
                "option_explanations": [
                    {
                        "option": "A. CloudWatch Logs",
                        "explanation": "CloudWatch Logs collects logs, but isn't specifically designed for identifying slow database queries.",
                        "is_correct": false
                    },
                    {
                        "option": "B. AWS X-Ray",
                        "explanation": "X-Ray is for application tracing, not database query analysis.",
                        "is_correct": false
                    },
                    {
                        "option": "C. RDS Performance Insights",
                        "explanation": "This service provides detailed database performance metrics and identifies slow queries.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Amazon CloudTrail",
                        "explanation": "CloudTrail tracks API calls but not internal database performance.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "6dc6bc88-176c-40b6-9026-2dae46923230",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Use data stores in application development",
                "question": "Your application uses Amazon DynamoDB.  To ensure efficient data retrieval, you should design your tables with appropriate primary keys. What is a consideration when choosing a primary key for DynamoDB?",
                "options": [
                    "A. Primary keys must be globally unique across all DynamoDB tables.",
                    "B. Primary keys should always be composite keys.",
                    "C. The choice of primary key impacts query performance and data modeling.",
                    "D. Primary keys in DynamoDB can only be strings."
                ],
                "correct_answer": "C. The choice of primary key impacts query performance and data modeling.",
                "explanation": "The primary key significantly affects query performance and how data is accessed.  Choosing an appropriate primary key is crucial for efficient data retrieval.  Primary keys do not need to be globally unique across tables and can be composite or simple.  They also support various data types, not just strings.",
                "difficulty": "easy",
                "aws_services": [
                    "DynamoDB"
                ],
                "option_explanations": [
                    {
                        "option": "A. Primary keys must be globally unique across all DynamoDB tables.",
                        "explanation": "Incorrect; uniqueness is only required within a single table.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Primary keys should always be composite keys.",
                        "explanation": "Incorrect; the choice depends on the access patterns.",
                        "is_correct": false
                    },
                    {
                        "option": "C. The choice of primary key impacts query performance and data modeling.",
                        "explanation": "Correct; the primary key is fundamental to DynamoDB's performance and data structure.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Primary keys in DynamoDB can only be strings.",
                        "explanation": "Incorrect; DynamoDB supports various data types for primary keys.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "d997ffbf-7a4f-4f94-84ea-07083c9dac1b",
                "domain": "deployment",
                "type": "multiple-choice",
                "task": "Deploy code using AWS CI/CD services",
                "question": "You are deploying a simple Node.js application to AWS using CodePipeline.  Your pipeline includes CodeCommit, CodeBuild, and CodeDeploy.  The CodeBuild project successfully compiles the application, but the CodeDeploy stage fails with an error indicating that the application server is unreachable. What is the MOST likely cause?",
                "options": [
                    "A. The CodeBuild project did not correctly package the application.",
                    "B. The IAM role associated with CodeDeploy does not have sufficient permissions to access the EC2 instances.",
                    "C. The CodePipeline pipeline is not configured correctly to trigger CodeDeploy.",
                    "D. The EC2 instance hosting the application is not running."
                ],
                "correct_answer": "B. The IAM role associated with CodeDeploy does not have sufficient permissions to access the EC2 instances.",
                "explanation": "CodeDeploy needs appropriate IAM permissions to connect to and deploy to the target EC2 instances.  Insufficient permissions are the most common cause of deployment failures.",
                "difficulty": "easy",
                "aws_services": [
                    "CodePipeline",
                    "CodeBuild",
                    "CodeDeploy",
                    "IAM",
                    "EC2"
                ],
                "option_explanations": [
                    {
                        "option": "A. The CodeBuild project did not correctly package the application.",
                        "explanation": "While possible, a packaging error would likely result in a different error message.",
                        "is_correct": false
                    },
                    {
                        "option": "B. The IAM role associated with CodeDeploy does not have sufficient permissions to access the EC2 instances.",
                        "explanation": "This is the most likely cause.  CodeDeploy needs permissions to connect to and deploy on the EC2 instances.",
                        "is_correct": true
                    },
                    {
                        "option": "C. The CodePipeline pipeline is not configured correctly to trigger CodeDeploy.",
                        "explanation": "If the pipeline isn't triggered, CodeDeploy wouldn't run at all.",
                        "is_correct": false
                    },
                    {
                        "option": "D. The EC2 instance hosting the application is not running.",
                        "explanation": "While possible, the error message would likely indicate a connection failure to a specific instance, not a general 'unreachable' error.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "5317be9c-bde9-4d0c-be91-bc9fca6b065c",
                "domain": "troubleshooting",
                "type": "multiple-choice",
                "task": "Assist in root cause analysis",
                "question": "Your application is slow to respond, and CloudWatch shows high latency for DynamoDB queries.  What is the FIRST thing to check?",
                "options": [
                    "A. Check DynamoDB Provisioned Throughput.",
                    "B. Add more EC2 instances.",
                    "C. Increase the Lambda timeout.",
                    "D. Implement a CDN."
                ],
                "correct_answer": "A. Check DynamoDB Provisioned Throughput.",
                "explanation": "High latency on DynamoDB queries is often due to insufficient provisioned throughput. Checking the consumed capacity versus provisioned capacity is the most direct way to determine if this is the cause.",
                "difficulty": "easy",
                "aws_services": [
                    "DynamoDB",
                    "CloudWatch"
                ],
                "option_explanations": [
                    {
                        "option": "A. Check DynamoDB Provisioned Throughput.",
                        "explanation": "This is the most direct way to determine if DynamoDB capacity is the bottleneck.",
                        "is_correct": true
                    },
                    {
                        "option": "B. Add more EC2 instances.",
                        "explanation": "Adding more EC2 instances is not relevant if the bottleneck is DynamoDB.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Increase the Lambda timeout.",
                        "explanation": "Increasing the timeout doesn't address the DynamoDB latency issue.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Implement a CDN.",
                        "explanation": "A CDN is irrelevant for addressing DynamoDB query latency.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "a2175b9c-835f-44fd-a2f5-5c75aa065bb5",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Develop code for AWS Lambda",
                "question": "Which AWS service is a managed service for building and deploying serverless applications?",
                "options": [
                    "A. EC2",
                    "B. Elastic Beanstalk",
                    "C. AWS Lambda",
                    "D. S3"
                ],
                "correct_answer": "C. AWS Lambda",
                "explanation": "AWS Lambda allows you to run code without managing servers.",
                "difficulty": "easy",
                "aws_services": [
                    "Lambda"
                ],
                "option_explanations": [
                    {
                        "option": "A. EC2",
                        "explanation": "Requires server management.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Elastic Beanstalk",
                        "explanation": "Simplifies deployment, but not specifically for serverless.",
                        "is_correct": false
                    },
                    {
                        "option": "C. AWS Lambda",
                        "explanation": "Lambda is a serverless compute service.",
                        "is_correct": true
                    },
                    {
                        "option": "D. S3",
                        "explanation": "Object storage service.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "98c39ec6-881c-47f7-b36f-273b1a5f03ac",
                "domain": "security",
                "type": "multiple-choice",
                "task": "Manage sensitive data in application code",
                "question": "Which of the following is NOT a recommended practice for managing sensitive data in your application code?",
                "options": [
                    "A. Use environment variables to store sensitive data.",
                    "B. Hardcode sensitive data directly into your code.",
                    "C. Use AWS Secrets Manager to store and retrieve sensitive data.",
                    "D. Encrypt sensitive data at rest and in transit."
                ],
                "correct_answer": "B. Hardcode sensitive data directly into your code.",
                "explanation": "Hardcoding sensitive data is a major security risk.",
                "difficulty": "easy",
                "aws_services": [
                    "Secrets Manager"
                ],
                "option_explanations": [
                    {
                        "option": "A. Use environment variables to store sensitive data.",
                        "explanation": "Using environment variables is a better practice than hardcoding.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Hardcode sensitive data directly into your code.",
                        "explanation": "This is a very bad practice and should be avoided.",
                        "is_correct": true
                    },
                    {
                        "option": "C. Use AWS Secrets Manager to store and retrieve sensitive data.",
                        "explanation": "This is a recommended best practice.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Encrypt sensitive data at rest and in transit.",
                        "explanation": "Encryption is a crucial security measure.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "0d5279fe-f85a-44f0-9c29-de0ac8a5ab7f",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Instrument code for observability",
                "question": "Which AWS service is best for collecting and analyzing application logs and metrics?",
                "options": [
                    "A.  AWS KMS",
                    "B. AWS S3",
                    "C. AWS CloudWatch",
                    "D. AWS DynamoDB"
                ],
                "correct_answer": "C. AWS CloudWatch",
                "explanation": "CloudWatch is a monitoring and logging service that collects and analyzes application logs and metrics.",
                "difficulty": "easy",
                "aws_services": [
                    "CloudWatch"
                ],
                "option_explanations": [
                    {
                        "option": "A. AWS KMS",
                        "explanation": "KMS is for key management.",
                        "is_correct": false
                    },
                    {
                        "option": "B. AWS S3",
                        "explanation": "S3 is for object storage.",
                        "is_correct": false
                    },
                    {
                        "option": "C. AWS CloudWatch",
                        "explanation": "CloudWatch is designed for monitoring and logging.",
                        "is_correct": true
                    },
                    {
                        "option": "D. AWS DynamoDB",
                        "explanation": "DynamoDB is a NoSQL database.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "55eef2e9-6b4e-4c88-9d31-3546ef042e8a",
                "domain": "security",
                "type": "multiple-choice",
                "task": "Manage sensitive data in application code",
                "question": "Which AWS service offers a managed solution for storing and retrieving sensitive information such as API keys, database credentials, and other secrets?",
                "options": [
                    "A. Amazon S3",
                    "B. AWS KMS",
                    "C. AWS Secrets Manager",
                    "D. AWS IAM"
                ],
                "correct_answer": "C. AWS Secrets Manager",
                "explanation": "AWS Secrets Manager is purpose-built for secure storage and retrieval of application secrets.",
                "difficulty": "easy",
                "aws_services": [
                    "Secrets Manager"
                ],
                "option_explanations": [
                    {
                        "option": "A. Amazon S3",
                        "explanation": "S3 is for object storage, not secret management.",
                        "is_correct": false
                    },
                    {
                        "option": "B. AWS KMS",
                        "explanation": "KMS manages encryption keys.",
                        "is_correct": false
                    },
                    {
                        "option": "C. AWS Secrets Manager",
                        "explanation": "Secrets Manager is the ideal service for this task.",
                        "is_correct": true
                    },
                    {
                        "option": "D. AWS IAM",
                        "explanation": "IAM handles identity and access management, not secret storage.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "7e265568-7be8-4f79-bf6b-9211970f9fd4",
                "domain": "security",
                "type": "multiple-choice",
                "task": "Implement encryption using AWS services",
                "question": "You want to encrypt data in transit between your application and an S3 bucket. What is the best way to achieve this?",
                "options": [
                    "A. Use AWS KMS to encrypt the data before sending it to S3.",
                    "B. Use HTTPS to encrypt the data during transmission.",
                    "C. Enable server-side encryption in S3.",
                    "D. Use Amazon SQS to encrypt the data."
                ],
                "correct_answer": "B. Use HTTPS to encrypt the data during transmission.",
                "explanation": "HTTPS encrypts data in transit, protecting it between your application and S3.  Server-side encryption (option C) protects data at rest.",
                "difficulty": "easy",
                "aws_services": [
                    "S3"
                ],
                "option_explanations": [
                    {
                        "option": "A. Use AWS KMS to encrypt the data before sending it to S3.",
                        "explanation": "KMS is for encrypting data at rest or managing encryption keys, not for encrypting data in transit.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Use HTTPS to encrypt the data during transmission.",
                        "explanation": "HTTPS is the standard secure protocol for data in transit.",
                        "is_correct": true
                    },
                    {
                        "option": "C. Enable server-side encryption in S3.",
                        "explanation": "This protects data at rest, not in transit.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Use Amazon SQS to encrypt the data.",
                        "explanation": "SQS is a message queue service, not a method for encrypting data in transit.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "c2817f9c-9b66-4273-be9d-0d82be4498e1",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Automate deployment testing",
                "question": "What is the primary function of AWS CodeBuild?",
                "options": [
                    "A. To deploy code to EC2 instances",
                    "B. To automate the build process of application code",
                    "C. To manage infrastructure as code",
                    "D. To orchestrate microservices"
                ],
                "correct_answer": "B. To automate the build process of application code",
                "explanation": "CodeBuild is a fully managed build service that compiles source code, runs tests, and produces artifacts.",
                "difficulty": "easy",
                "aws_services": [
                    "CodeBuild"
                ],
                "option_explanations": [
                    {
                        "option": "A. To deploy code to EC2 instances",
                        "explanation": "That's CodeDeploy's function.",
                        "is_correct": false
                    },
                    {
                        "option": "B. To automate the build process of application code",
                        "explanation": "This is CodeBuild's core function.",
                        "is_correct": true
                    },
                    {
                        "option": "C. To manage infrastructure as code",
                        "explanation": "CloudFormation manages infrastructure as code.",
                        "is_correct": false
                    },
                    {
                        "option": "D. To orchestrate microservices",
                        "explanation": "Step Functions handles microservice orchestration.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "01eb7c36-5220-4b1d-bf25-45e67b405c99",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Use data stores in application development",
                "question": "You need to store user session data for your application. Which AWS service is best suited for this purpose?",
                "options": [
                    "A. Amazon S3",
                    "B. Amazon DynamoDB",
                    "C. Amazon SQS",
                    "D. Amazon SNS"
                ],
                "correct_answer": "B. Amazon DynamoDB",
                "explanation": "DynamoDB is a NoSQL database ideal for storing and retrieving user session data quickly. S3 is for object storage, SQS is for queuing messages, and SNS is for publishing messages.",
                "difficulty": "easy",
                "aws_services": [
                    "DynamoDB"
                ],
                "option_explanations": [
                    {
                        "option": "A. Amazon S3",
                        "explanation": "S3 is object storage, not suitable for session data.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Amazon DynamoDB",
                        "explanation": "DynamoDB is a fast NoSQL database, perfect for storing and retrieving session data.",
                        "is_correct": true
                    },
                    {
                        "option": "C. Amazon SQS",
                        "explanation": "SQS is for asynchronous messaging, not data storage.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Amazon SNS",
                        "explanation": "SNS is for pub/sub messaging, not data storage.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "8cffe680-e984-4c83-b94d-bcc9409a33f6",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Optimize applications by using AWS services and features",
                "question": "Which AWS service provides distributed in-memory caching?",
                "options": [
                    "A. Amazon RDS",
                    "B. Amazon ElastiCache",
                    "C. Amazon S3",
                    "D. Amazon DynamoDB"
                ],
                "correct_answer": "B. Amazon ElastiCache",
                "explanation": "ElastiCache provides managed in-memory caching using Redis or Memcached.",
                "difficulty": "easy",
                "aws_services": [
                    "ElastiCache"
                ],
                "option_explanations": [
                    {
                        "option": "A. Amazon RDS",
                        "explanation": "RDS is a relational database service.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Amazon ElastiCache",
                        "explanation": "Correct. ElastiCache is for in-memory data caching.",
                        "is_correct": true
                    },
                    {
                        "option": "C. Amazon S3",
                        "explanation": "S3 is object storage.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Amazon DynamoDB",
                        "explanation": "DynamoDB is a NoSQL database.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "772508fe-1771-41e4-8bf0-2901f2dbef76",
                "domain": "deployment",
                "type": "multiple-choice",
                "task": "Test applications in development environments",
                "question": "In a CodePipeline setup, which stage is responsible for testing the application code before deployment?",
                "options": [
                    "A. Source",
                    "B. Build",
                    "C. Deploy",
                    "D. Test"
                ],
                "correct_answer": "B. Build",
                "explanation": "The build stage typically includes testing as part of the build process.",
                "difficulty": "easy",
                "aws_services": [
                    "CodePipeline",
                    "CodeBuild"
                ],
                "option_explanations": [
                    {
                        "option": "A. Source",
                        "explanation": "The source stage just gets the code from the repository.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Build",
                        "explanation": "The build stage usually contains testing steps.",
                        "is_correct": true
                    },
                    {
                        "option": "C. Deploy",
                        "explanation": "Deploy is for deploying to the target environment.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Test",
                        "explanation": "While a dedicated test stage might exist, testing is commonly part of the Build stage.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "d19622f2-5323-4a04-b4ba-4d1c740dec69",
                "domain": "deployment",
                "type": "multiple-choice",
                "task": "Prepare application artifacts for deployment",
                "question": "Which AWS service allows you to define infrastructure as code using Python or other programming languages?",
                "options": [
                    "A. AWS CloudFormation",
                    "B. AWS CodeBuild",
                    "C. AWS CDK (Cloud Development Kit)",
                    "D. AWS CodeDeploy"
                ],
                "correct_answer": "C. AWS CDK (Cloud Development Kit)",
                "explanation": "The AWS CDK enables infrastructure definition through programming languages.",
                "difficulty": "easy",
                "aws_services": [
                    "CDK"
                ],
                "option_explanations": [
                    {
                        "option": "A. AWS CloudFormation",
                        "explanation": "CloudFormation uses JSON or YAML.",
                        "is_correct": false
                    },
                    {
                        "option": "B. AWS CodeBuild",
                        "explanation": "CodeBuild compiles and builds code.",
                        "is_correct": false
                    },
                    {
                        "option": "C. AWS CDK (Cloud Development Kit)",
                        "explanation": "CDK allows infrastructure definition in various programming languages.",
                        "is_correct": true
                    },
                    {
                        "option": "D. AWS CodeDeploy",
                        "explanation": "CodeDeploy deploys applications.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "5078d8db-d956-4e32-9ea0-672145d4285f",
                "domain": "troubleshooting",
                "type": "multiple-choice",
                "task": "Instrument code for observability",
                "question": "You are experiencing slow response times from your application.  You want to use CloudWatch to visualize the performance. Which feature is most useful to view overall response time metrics?",
                "options": [
                    "A. CloudWatch Logs",
                    "B. CloudWatch Alarms",
                    "C. CloudWatch Metrics",
                    "D. CloudWatch Events"
                ],
                "correct_answer": "C. CloudWatch Metrics",
                "explanation": "CloudWatch Metrics allows the collection and visualization of numerical data like response times, providing a clear picture of overall application performance.",
                "difficulty": "easy",
                "aws_services": [
                    "CloudWatch"
                ],
                "option_explanations": [
                    {
                        "option": "A. CloudWatch Logs",
                        "explanation": "Logs provide textual information, not direct performance metrics.",
                        "is_correct": false
                    },
                    {
                        "option": "B. CloudWatch Alarms",
                        "explanation": "Alarms trigger based on thresholds but don't directly visualize performance.",
                        "is_correct": false
                    },
                    {
                        "option": "C. CloudWatch Metrics",
                        "explanation": "Metrics are designed for collecting and graphing numerical performance data.",
                        "is_correct": true
                    },
                    {
                        "option": "D. CloudWatch Events",
                        "explanation": "Events are triggered by specific occurrences, not continuous performance metrics.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "a9094db4-19b0-4e75-8e80-f544ef12646e",
                "domain": "security",
                "type": "multiple-choice",
                "task": "Implement encryption using AWS services",
                "question": "Which AWS service is best suited for encrypting data at rest in an Amazon S3 bucket?",
                "options": [
                    "A. AWS Secrets Manager",
                    "B. AWS KMS",
                    "C. AWS Cognito",
                    "D. IAM"
                ],
                "correct_answer": "B. AWS KMS",
                "explanation": "AWS KMS (Key Management Service) is specifically designed for managing and using encryption keys.  It integrates seamlessly with S3 for server-side encryption.",
                "difficulty": "easy",
                "aws_services": [
                    "S3",
                    "KMS"
                ],
                "option_explanations": [
                    {
                        "option": "A. AWS Secrets Manager",
                        "explanation": "Secrets Manager is for managing application secrets, not encryption keys for data at rest.",
                        "is_correct": false
                    },
                    {
                        "option": "B. AWS KMS",
                        "explanation": "KMS is the correct service for managing encryption keys and enabling server-side encryption for S3.",
                        "is_correct": true
                    },
                    {
                        "option": "C. AWS Cognito",
                        "explanation": "Cognito is for user authentication and authorization.",
                        "is_correct": false
                    },
                    {
                        "option": "D. IAM",
                        "explanation": "IAM manages user access, but not the encryption keys themselves.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "ccc5fb99-e146-4bf3-94d5-3add0ed53d37",
                "domain": "troubleshooting",
                "type": "multiple-choice",
                "task": "Assist in root cause analysis",
                "question": "Your application uses ElastiCache for Redis.  Recently, you've observed increased latency.  Which CloudWatch metric should you prioritize to investigate this issue?",
                "options": [
                    "A. CPUUtilization",
                    "B. NetworkIn",
                    "C. CacheHits",
                    "D. BytesReceived"
                ],
                "correct_answer": "C. CacheHits",
                "explanation": "A low CacheHit rate indicates that many requests are missing cache entries, leading to increased latency as data must be fetched from the database.  This is a direct indicator of performance issues within the cache.",
                "difficulty": "easy",
                "aws_services": [
                    "ElastiCache",
                    "CloudWatch"
                ],
                "option_explanations": [
                    {
                        "option": "A. CPUUtilization",
                        "explanation": "High CPU utilization could contribute to latency, but it's not the primary indicator for Redis performance issues.",
                        "is_correct": false
                    },
                    {
                        "option": "B. NetworkIn",
                        "explanation": "High network traffic might suggest a problem but isn't the most direct measure of cache performance.",
                        "is_correct": false
                    },
                    {
                        "option": "C. CacheHits",
                        "explanation": "A low CacheHit rate strongly suggests that the cache isn't performing as expected, causing latency.",
                        "is_correct": true
                    },
                    {
                        "option": "D. BytesReceived",
                        "explanation": "The amount of data received is less directly related to the cache's performance than the hit ratio.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "e4d1e0f9-1adc-484c-bce4-4e6abab03751",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Manage sensitive data in application code",
                "question": "What's the best practice for managing secrets (like database passwords) within your AWS applications?",
                "options": [
                    "A. Hardcode them into your application code.",
                    "B. Store them in environment variables.",
                    "C. Use AWS Secrets Manager.",
                    "D. Use AWS S3"
                ],
                "correct_answer": "C. Use AWS Secrets Manager.",
                "explanation": "Secrets Manager is designed for secure storage and retrieval of sensitive information.",
                "difficulty": "easy",
                "aws_services": [
                    "Secrets Manager"
                ],
                "option_explanations": [
                    {
                        "option": "A. Hardcode them into your application code.",
                        "explanation": "Extremely insecure.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Store them in environment variables.",
                        "explanation": "Less secure than Secrets Manager.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Use AWS Secrets Manager.",
                        "explanation": "The recommended and secure way.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Use AWS S3",
                        "explanation": "S3 is not designed for secrets management.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "371251bb-f19e-431c-98b4-9a00d3ff143f",
                "domain": "security",
                "type": "multiple-choice",
                "task": "Implement authentication and authorization for AWS services and applications",
                "question": "You need to grant a user access only to read objects from an S3 bucket named 'my-bucket'. What's the least privileged IAM policy statement?",
                "options": [
                    "A. {\"Effect\":\"Allow\",\"Action\":\"s3:*\",\"Resource\":\"arn:aws:s3:::my-bucket/*\"}",
                    "B. {\"Effect\":\"Allow\",\"Action\":\"s3:GetObject\",\"Resource\":\"arn:aws:s3:::my-bucket/*\"}",
                    "C. {\"Effect\":\"Allow\",\"Action\":\"s3:ListBucket\",\"Resource\":\"arn:aws:s3:::my-bucket\"}",
                    "D. {\"Effect\":\"Allow\",\"Action\":\"s3:GetBucketLocation\",\"Resource\":\"arn:aws:s3:::my-bucket\"}"
                ],
                "correct_answer": "B. {\"Effect\":\"Allow\",\"Action\":\"s3:GetObject\",\"Resource\":\"arn:aws:s3:::my-bucket/*\"}",
                "explanation": "Option B uses the principle of least privilege by only granting the necessary action (s3:GetObject) on the specified resource. Options A, C, and D grant excessive permissions.",
                "difficulty": "easy",
                "aws_services": [
                    "IAM",
                    "S3"
                ],
                "option_explanations": [
                    {
                        "option": "A. {\"Effect\":\"Allow\",\"Action\":\"s3:*\",\"Resource\":\"arn:aws:s3:::my-bucket/*\"}",
                        "explanation": "This grants ALL S3 actions, which is too permissive.",
                        "is_correct": false
                    },
                    {
                        "option": "B. {\"Effect\":\"Allow\",\"Action\":\"s3:GetObject\",\"Resource\":\"arn:aws:s3:::my-bucket/*\"}",
                        "explanation": "This grants only the necessary permission to read objects.",
                        "is_correct": true
                    },
                    {
                        "option": "C. {\"Effect\":\"Allow\",\"Action\":\"s3:ListBucket\",\"Resource\":\"arn:aws:s3:::my-bucket\"}",
                        "explanation": "This only allows listing bucket contents, not reading objects.",
                        "is_correct": false
                    },
                    {
                        "option": "D. {\"Effect\":\"Allow\",\"Action\":\"s3:GetBucketLocation\",\"Resource\":\"arn:aws:s3:::my-bucket\"}",
                        "explanation": "This only allows retrieving the bucket's location.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "5212fb33-c8dc-44c9-9b63-bf7167e2ea27",
                "domain": "security",
                "type": "multiple-choice",
                "task": "Implement encryption using AWS services",
                "question": "You need to enforce HTTPS for your application load balancer. Which AWS service helps manage SSL/TLS certificates?",
                "options": [
                    "A. IAM",
                    "B. KMS",
                    "C. Certificate Manager (ACM)",
                    "D. Route 53"
                ],
                "correct_answer": "C. Certificate Manager (ACM)",
                "explanation": "AWS Certificate Manager (ACM) provides easy management of SSL/TLS certificates.",
                "difficulty": "easy",
                "aws_services": [
                    "ACM"
                ],
                "option_explanations": [
                    {
                        "option": "A. IAM",
                        "explanation": "IAM manages access control.",
                        "is_correct": false
                    },
                    {
                        "option": "B. KMS",
                        "explanation": "KMS handles encryption keys.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Certificate Manager (ACM)",
                        "explanation": "ACM is designed for managing SSL/TLS certificates.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Route 53",
                        "explanation": "Route 53 is a DNS service.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "3814733f-9b9a-4838-880f-63f2ac0e13f5",
                "domain": "troubleshooting",
                "type": "multiple-choice",
                "task": "Assist in root cause analysis",
                "question": "Your Lambda function, processing images uploaded to S3, is experiencing slow execution times.  CloudWatch metrics show high CPU utilization and increased invocation duration. Which of the following is the MOST efficient first step in troubleshooting this issue?",
                "options": [
                    "A. Increase the Lambda function's timeout setting.",
                    "B. Implement X-Ray tracing to identify performance bottlenecks within the function.",
                    "C. Scale up the number of Lambda function concurrent executions.",
                    "D. Reduce the size of the images uploaded to S3."
                ],
                "correct_answer": "B. Implement X-Ray tracing to identify performance bottlenecks within the function.",
                "explanation": "X-Ray provides detailed tracing of requests, helping pinpoint bottlenecks within the Lambda function's code.  While the other options might help, they are less targeted and may not address the root cause.  X-Ray allows for precise diagnosis.",
                "difficulty": "easy",
                "aws_services": [
                    "Lambda",
                    "CloudWatch",
                    "X-Ray",
                    "S3"
                ],
                "option_explanations": [
                    {
                        "option": "A. Increase the Lambda function's timeout setting.",
                        "explanation": "This is a workaround, not a solution. It masks the problem rather than addressing the root cause.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Implement X-Ray tracing to identify performance bottlenecks within the function.",
                        "explanation": "This directly addresses the need to identify the specific cause of slow execution within the function's code.",
                        "is_correct": true
                    },
                    {
                        "option": "C. Scale up the number of Lambda function concurrent executions.",
                        "explanation": "This might improve overall throughput but won't address the performance bottleneck within the function itself.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Reduce the size of the images uploaded to S3.",
                        "explanation": "This addresses a potential contributing factor but doesn't directly solve the slow execution time within the Lambda function.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "25b5a18d-d6d2-49d5-9e1c-38e89cdd5322",
                "domain": "security",
                "type": "multiple-choice",
                "task": "Implement authentication and authorization for AWS services and applications",
                "question": "What is the primary benefit of using IAM roles instead of access keys for EC2 instances?",
                "options": [
                    "A. Reduced cost",
                    "B. Enhanced security by eliminating the need to manage access keys",
                    "C. Improved performance",
                    "D. Easier deployment"
                ],
                "correct_answer": "B. Enhanced security by eliminating the need to manage access keys",
                "explanation": "IAM roles provide temporary credentials, eliminating the need to manage and rotate access keys, thereby reducing security risks.",
                "difficulty": "easy",
                "aws_services": [
                    "IAM",
                    "EC2"
                ],
                "option_explanations": [
                    {
                        "option": "A. Reduced cost",
                        "explanation": "While roles might indirectly reduce costs by avoiding key rotation issues, it's not the primary benefit.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Enhanced security by eliminating the need to manage access keys",
                        "explanation": "This is the core security advantage of IAM roles.",
                        "is_correct": true
                    },
                    {
                        "option": "C. Improved performance",
                        "explanation": "Performance is not directly affected by using roles instead of access keys.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Easier deployment",
                        "explanation": "While potentially easier, enhanced security is the primary reason.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "eab7d159-cb21-407b-9ac6-ec6f2c44b24d",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Use data stores in application development",
                "question": "Your application needs to asynchronously process large volumes of data. Which AWS service is most suitable for this task?",
                "options": [
                    "A. Amazon S3",
                    "B. Amazon DynamoDB",
                    "C. Amazon Kinesis",
                    "D. Amazon RDS"
                ],
                "correct_answer": "C. Amazon Kinesis",
                "explanation": "Kinesis is a fully managed streaming data service for processing large volumes of data records in real time.",
                "difficulty": "easy",
                "aws_services": [
                    "Kinesis"
                ],
                "option_explanations": [
                    {
                        "option": "A. Amazon S3",
                        "explanation": "S3 is object storage, not designed for real-time processing.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Amazon DynamoDB",
                        "explanation": "DynamoDB is a NoSQL database, good for transactional data but not ideal for high-volume streaming data.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Amazon Kinesis",
                        "explanation": "Kinesis is a streaming data platform perfect for high-volume, real-time processing.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Amazon RDS",
                        "explanation": "RDS is for relational databases, not suitable for streaming data.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "ca0aefbe-0d91-4197-abc8-71855936e851",
                "domain": "deployment",
                "type": "multiple-choice",
                "task": "Prepare application artifacts for deployment",
                "question": "You want to use AWS CloudFormation to create an EC2 instance.  What type of CloudFormation template would you use?",
                "options": [
                    "A. Serverless Application Model (SAM) template",
                    "B. AWS CDK (Cloud Development Kit) application",
                    "C. JSON or YAML template",
                    "D. Python script"
                ],
                "correct_answer": "C. JSON or YAML template",
                "explanation": "CloudFormation uses JSON or YAML to define the infrastructure.",
                "difficulty": "easy",
                "aws_services": [
                    "CloudFormation",
                    "EC2"
                ],
                "option_explanations": [
                    {
                        "option": "A. Serverless Application Model (SAM) template",
                        "explanation": "SAM is for serverless applications, not necessarily EC2.",
                        "is_correct": false
                    },
                    {
                        "option": "B. AWS CDK (Cloud Development Kit) application",
                        "explanation": "CDK is a higher-level framework but still outputs CloudFormation templates.",
                        "is_correct": false
                    },
                    {
                        "option": "C. JSON or YAML template",
                        "explanation": "These are the standard formats for CloudFormation templates.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Python script",
                        "explanation": "While you can use Python to generate templates, the template itself is JSON or YAML.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "c3e1247d-53ae-47c1-a3e1-20c5a4fa62a8",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Deploy code using AWS CI/CD services",
                "question": "You need to create a highly available and scalable application. Which AWS service is MOST suitable for managing your application's deployment across multiple Availability Zones?",
                "options": [
                    "A. EC2",
                    "B. Lambda",
                    "C. Elastic Beanstalk",
                    "D. S3"
                ],
                "correct_answer": "C. Elastic Beanstalk",
                "explanation": "Elastic Beanstalk simplifies deployment and management of applications across multiple AZs for high availability.",
                "difficulty": "easy",
                "aws_services": [
                    "Elastic Beanstalk"
                ],
                "option_explanations": [
                    {
                        "option": "A. EC2",
                        "explanation": "Requires manual configuration for HA across AZs.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Lambda",
                        "explanation": "Serverless; automatically handles HA.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Elastic Beanstalk",
                        "explanation": "Provides easy HA across AZs.",
                        "is_correct": true
                    },
                    {
                        "option": "D. S3",
                        "explanation": "Object storage, not for application deployment.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "f747e355-8be8-4234-9144-5f338f3d9ebe",
                "domain": "deployment",
                "type": "multiple-choice",
                "task": "Prepare application artifacts for deployment",
                "question": "Your CodePipeline pipeline is failing because the CodeBuild project cannot find the necessary dependencies. What is the MOST likely solution?",
                "options": [
                    "A. Increase the instance type of the CodeBuild project.",
                    "B. Add the dependency information to the buildspec.yml file.",
                    "C. Configure a different AWS region for CodeBuild.",
                    "D. Increase the timeout of the CodeBuild project."
                ],
                "correct_answer": "B. Add the dependency information to the buildspec.yml file.",
                "explanation": "The buildspec.yml file defines the build commands and dependencies for the CodeBuild project.",
                "difficulty": "easy",
                "aws_services": [
                    "CodeBuild",
                    "CodePipeline"
                ],
                "option_explanations": [
                    {
                        "option": "A. Increase the instance type of the CodeBuild project.",
                        "explanation": "This might help with performance but won't solve the dependency issue.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Add the dependency information to the buildspec.yml file.",
                        "explanation": "This correctly specifies where the build process should find the needed dependencies.",
                        "is_correct": true
                    },
                    {
                        "option": "C. Configure a different AWS region for CodeBuild.",
                        "explanation": "Region changes are unlikely to affect dependency resolution.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Increase the timeout of the CodeBuild project.",
                        "explanation": "A timeout issue would manifest differently; this doesn't address the missing dependency.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "a6ef4bb1-7470-49d6-9974-50c9ae017d3d",
                "domain": "security",
                "type": "multiple-choice",
                "task": "Implement authentication and authorization for AWS services and applications",
                "question": "Which AWS service is used to assume a role in another AWS account?",
                "options": [
                    "A. IAM",
                    "B. STS",
                    "C. Cognito",
                    "D. Secrets Manager"
                ],
                "correct_answer": "B. STS",
                "explanation": "AWS Security Token Service (STS) allows you to assume a role in a different account or within the same account.",
                "difficulty": "easy",
                "aws_services": [
                    "STS"
                ],
                "option_explanations": [
                    {
                        "option": "A. IAM",
                        "explanation": "IAM manages identities and permissions, but doesn't handle role assumption directly.",
                        "is_correct": false
                    },
                    {
                        "option": "B. STS",
                        "explanation": "STS is used for temporary credential generation, including role assumption.",
                        "is_correct": true
                    },
                    {
                        "option": "C. Cognito",
                        "explanation": "Cognito handles user authentication for applications, not inter-account access.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Secrets Manager",
                        "explanation": "Secrets Manager manages application secrets, not role assumption.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "6b9062cf-2c00-4d5e-8f0d-008ee363dee9",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Develop code for AWS Lambda",
                "question": "Which AWS service allows you to orchestrate multiple AWS Lambda functions into a state machine?",
                "options": [
                    "A. AWS Step Functions",
                    "B. AWS CloudFormation",
                    "C. AWS CodePipeline",
                    "D. AWS API Gateway"
                ],
                "correct_answer": "A. AWS Step Functions",
                "explanation": "AWS Step Functions is a service specifically designed to coordinate and manage the execution of multiple AWS Lambda functions, defining workflows using state machines.  CloudFormation is for infrastructure provisioning, CodePipeline for CI/CD, and API Gateway for creating APIs.",
                "difficulty": "easy",
                "aws_services": [
                    "Step Functions",
                    "CloudFormation",
                    "CodePipeline",
                    "API Gateway"
                ],
                "option_explanations": [
                    {
                        "option": "A. AWS Step Functions",
                        "explanation": "Step Functions is the correct service for orchestrating Lambda functions into state machines.",
                        "is_correct": true
                    },
                    {
                        "option": "B. AWS CloudFormation",
                        "explanation": "CloudFormation is used for infrastructure as code, not for orchestrating Lambda functions.",
                        "is_correct": false
                    },
                    {
                        "option": "C. AWS CodePipeline",
                        "explanation": "CodePipeline is a CI/CD service, not for orchestrating Lambda function workflows.",
                        "is_correct": false
                    },
                    {
                        "option": "D. AWS API Gateway",
                        "explanation": "API Gateway creates and manages APIs; it does not directly orchestrate Lambda function execution.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "9922939b-e519-4b3e-a2c4-0306cd98e0e5",
                "domain": "deployment",
                "type": "multiple-choice",
                "task": "Automate deployment testing",
                "question": "You're using CodePipeline to deploy your application.  You want to ensure that only specific changes (those merged into a particular branch) trigger a deployment. How can you achieve this?",
                "options": [
                    "A. Configure CodePipeline to poll the repository every minute.",
                    "B. Use a webhook from your repository to trigger CodePipeline.",
                    "C. Configure a filter in CodePipeline to only accept commits from the specific branch.",
                    "D. Manually trigger the CodePipeline pipeline for each deployment."
                ],
                "correct_answer": "C. Configure a filter in CodePipeline to only accept commits from the specific branch.",
                "explanation": "CodePipeline allows you to filter source changes based on branch, commit message, or other criteria.",
                "difficulty": "easy",
                "aws_services": [
                    "CodePipeline"
                ],
                "option_explanations": [
                    {
                        "option": "A. Configure CodePipeline to poll the repository every minute.",
                        "explanation": "Polling is less efficient and can lead to unnecessary pipeline runs.",
                        "is_correct": false
                    },
                    {
                        "option": "B. Use a webhook from your repository to trigger CodePipeline.",
                        "explanation": "Webhooks are more efficient than polling, but don't directly filter branches.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Configure a filter in CodePipeline to only accept commits from the specific branch.",
                        "explanation": "This directly addresses the requirement by filtering the source changes based on branch.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Manually trigger the CodePipeline pipeline for each deployment.",
                        "explanation": "Manual triggering is not an automated solution.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "47d9f74a-83d9-4304-9683-b493e37e8268",
                "domain": "troubleshooting",
                "type": "multiple-choice",
                "task": "Instrument code for observability",
                "question": "You need to understand the sequence of API calls made to your application. Which AWS service is best suited for this task?",
                "options": [
                    "A. CloudTrail",
                    "B. CloudWatch",
                    "C. X-Ray",
                    "D. Config"
                ],
                "correct_answer": "C. X-Ray",
                "explanation": "X-Ray provides detailed tracing of requests, showing the sequence of calls and their timing, helping to understand the flow of requests through your application.",
                "difficulty": "easy",
                "aws_services": [
                    "X-Ray"
                ],
                "option_explanations": [
                    {
                        "option": "A. CloudTrail",
                        "explanation": "CloudTrail logs API calls to AWS services, not your application's internal calls.",
                        "is_correct": false
                    },
                    {
                        "option": "B. CloudWatch",
                        "explanation": "CloudWatch monitors metrics and logs, but doesn't provide the detailed request tracing that X-Ray offers.",
                        "is_correct": false
                    },
                    {
                        "option": "C. X-Ray",
                        "explanation": "X-Ray is designed for detailed application tracing, showing the sequence of calls and their performance.",
                        "is_correct": true
                    },
                    {
                        "option": "D. Config",
                        "explanation": "Config tracks configuration changes, not the sequence of API calls.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "bad395e9-822d-4b6d-a064-549ee8852dcb",
                "domain": "security",
                "type": "multiple-choice",
                "task": "Implement authentication and authorization for AWS services and applications",
                "question": "What does RBAC stand for in the context of AWS security?",
                "options": [
                    "A. Role-Based Access Control",
                    "B. Resource-Based Access Control",
                    "C. Request-Based Access Control",
                    "D. Region-Based Access Control"
                ],
                "correct_answer": "A. Role-Based Access Control",
                "explanation": "RBAC is a central concept in managing permissions in AWS.",
                "difficulty": "easy",
                "aws_services": [
                    "IAM"
                ],
                "option_explanations": [
                    {
                        "option": "A. Role-Based Access Control",
                        "explanation": "This is the correct definition.",
                        "is_correct": true
                    },
                    {
                        "option": "B. Resource-Based Access Control",
                        "explanation": "This is not a standard AWS term.",
                        "is_correct": false
                    },
                    {
                        "option": "C. Request-Based Access Control",
                        "explanation": "This is not a standard AWS term.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Region-Based Access Control",
                        "explanation": "This is not a standard AWS term.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "0860c30e-1564-4ba1-81c7-74c9661b8149",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Develop code for applications hosted on AWS",
                "question": "Which AWS service is best for managing the lifecycle of your application's infrastructure as code?",
                "options": [
                    "A. AWS CodePipeline",
                    "B. AWS CodeDeploy",
                    "C. AWS CloudFormation",
                    "D. AWS Elastic Beanstalk"
                ],
                "correct_answer": "C. AWS CloudFormation",
                "explanation": "CloudFormation allows you to define and manage your infrastructure as code, provisioning and updating resources automatically.",
                "difficulty": "easy",
                "aws_services": [
                    "CloudFormation"
                ],
                "option_explanations": [
                    {
                        "option": "A. AWS CodePipeline",
                        "explanation": "CodePipeline is for CI/CD pipelines.",
                        "is_correct": false
                    },
                    {
                        "option": "B. AWS CodeDeploy",
                        "explanation": "CodeDeploy deploys application code, not infrastructure.",
                        "is_correct": false
                    },
                    {
                        "option": "C. AWS CloudFormation",
                        "explanation": "CloudFormation manages infrastructure as code.",
                        "is_correct": true
                    },
                    {
                        "option": "D. AWS Elastic Beanstalk",
                        "explanation": "Elastic Beanstalk simplifies deployment but doesn't offer the same level of control as CloudFormation.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "09aa0d92-c07a-4e93-b950-1bec25cb513c",
                "domain": "security",
                "type": "multiple-choice",
                "task": "Implement authentication and authorization for AWS services and applications",
                "question": "You are using AWS Cognito for user authentication. What is a JSON Web Token (JWT)?",
                "options": [
                    "A. A method for encrypting data at rest.",
                    "B. A standard for securely transmitting sensitive data.",
                    "C. A token containing user information and authentication data.",
                    "D. An IAM policy statement."
                ],
                "correct_answer": "C. A token containing user information and authentication data.",
                "explanation": "JWTS are commonly used in Cognito for representing user authentication status.",
                "difficulty": "easy",
                "aws_services": [
                    "Cognito"
                ],
                "option_explanations": [
                    {
                        "option": "A. A method for encrypting data at rest.",
                        "explanation": "This describes encryption, not JWTs.",
                        "is_correct": false
                    },
                    {
                        "option": "B. A standard for securely transmitting sensitive data.",
                        "explanation": "While JWTs are used securely, this is not their primary function.",
                        "is_correct": false
                    },
                    {
                        "option": "C. A token containing user information and authentication data.",
                        "explanation": "JWTs carry user data and verify authentication.",
                        "is_correct": true
                    },
                    {
                        "option": "D. An IAM policy statement.",
                        "explanation": "IAM policies control access to AWS resources.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "1a5a2e72-b92e-40f2-9a80-6c7f362ffc1e",
                "domain": "security",
                "type": "multiple-choice",
                "task": "Implement authentication and authorization for AWS services and applications",
                "question": "Which authentication protocol is commonly used with AWS Cognito?",
                "options": [
                    "A. SAML",
                    "B. OAuth 2.0",
                    "C. Kerberos",
                    "D. NTLM"
                ],
                "correct_answer": "B. OAuth 2.0",
                "explanation": "OAuth 2.0 is frequently integrated with Cognito for user authorization flows.",
                "difficulty": "easy",
                "aws_services": [
                    "Cognito"
                ],
                "option_explanations": [
                    {
                        "option": "A. SAML",
                        "explanation": "SAML is another option, but OAuth 2.0 is more common with Cognito.",
                        "is_correct": false
                    },
                    {
                        "option": "B. OAuth 2.0",
                        "explanation": "OAuth 2.0 is widely used with Cognito.",
                        "is_correct": true
                    },
                    {
                        "option": "C. Kerberos",
                        "explanation": "Kerberos is not typically used with Cognito.",
                        "is_correct": false
                    },
                    {
                        "option": "D. NTLM",
                        "explanation": "NTLM is not typically used with Cognito.",
                        "is_correct": false
                    }
                ]
            },
            {
                "question_id": "eeb4cd8e-5820-4f4c-9d31-24afa73a8ef4",
                "domain": "development",
                "type": "multiple-choice",
                "task": "Develop code for applications hosted on AWS",
                "question": "What AWS service can you use to send real-time messages to multiple subscribers?",
                "options": [
                    "A. SQS",
                    "B. SNS",
                    "C. S3",
                    "D. Kinesis"
                ],
                "correct_answer": "B. SNS",
                "explanation": "SNS (Simple Notification Service) is a pub/sub messaging service ideal for broadcasting messages to multiple subscribers.",
                "difficulty": "easy",
                "aws_services": [
                    "SNS"
                ],
                "option_explanations": [
                    {
                        "option": "A. SQS",
                        "explanation": "SQS is for queuing messages, not real-time broadcasting.",
                        "is_correct": false
                    },
                    {
                        "option": "B. SNS",
                        "explanation": "SNS is a pub/sub messaging service for broadcasting messages.",
                        "is_correct": true
                    },
                    {
                        "option": "C. S3",
                        "explanation": "S3 is object storage, not a messaging service.",
                        "is_correct": false
                    },
                    {
                        "option": "D. Kinesis",
                        "explanation": "Kinesis is for streaming data, not real-time broadcasting to multiple subscribers.",
                        "is_correct": false
                    }
                ]
            }
        ],
        "created_at": {
            "$date": "2025-07-30T11:45:26.573Z"
        },
        "total_questions": 65
    }
]