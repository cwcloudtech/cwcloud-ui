// instance       100,
// project       200,
// user        300,
// bucket 400,
// provider     500,
// consumption 700
// environment 800
// general 1000
// inputs error 1100
export const englishLanguage = {
    error_codes: {
        "reset_link_invalid": "This reset link is invalid or has expired: ask for a new one",
        "confirmation_link_expired": "This confirmation link has expired: ask for a new one below",
        "ip_banned": "Your IP address has been banned",
        "ip_ban_admin": "This IP address is used by an admin account: it can't be banned",
        "ip_ban_self": "You can't ban your own IP address",
        "invalid_ip": "Invalid IP address",
        "ip_not_found": "This IP address is unknown",
        "invalid_date": "Invalid date",
        "400": "Invalid request",
        "401": "Access to the requested resource requires authentication",
        "403": "Permission denied",
        "404": "Resource not found",
        "409": "Resource in conflict",
        "422": "There's mandatory fields missing",
        "429": "You exceeded the quota",
        "500": "Internal Server Error",
        "502": "API is unavailable for now",
        "instance_not_found": "Instance not found",
        "instance_updated": "Instance successfully updated",
        "instance_deleted": "Instance successfully deleted",
        "instance_type_not_exist": "Instance type does not exist",
        "instance_type_not_available": "This instance type isn't available in the zone of the instance",
        "action_not_exist": "Action does not exist",
        "instance_stopped": "Instance already stopped",
        "can_not_stop_instance_while_reboot": "You can't stop the Instance while rebooting",
        "can_not_stop_instance_while_start": "You can't stop the Instance while starting",
        "instance_stopping": "Instance already stopping",
        "instance_running": "Instance already running",
        "can_not_start_instance_while_reboot": "You can't start the Instance while rebooting",
        "instance_starting": "Instance already starting",
        "instance_not_starting": "The instance isn't starting anymore",
        "can_not_start_instance_while_stop": "You can't start the Instance while stopping",
        "instance_rebooting": "Instance already rebooting",
        "can_not_reboot_instance_while_start": "You can't reboot the Instance while starting",
        "can_not_reboot_instance_while_stop": "You can't reboot the Instance while stopping",
        "can_not_reboot_protected_instance": "You can't reboot a protected instance",
        "instance_active": "Instance already active",
        "can_not_delete_instance_while_running_or_stopped": "You can't delete the instance while it is not running or stopped",
        "update_instance_status_failed": "You can't update the instance status (probably protected on the cloud provider side)",
        "select_playbook": "Please specify the playbook you want to attach",
        "playbook_not_found": "Playbook not found",
        "instance_exists": "Instance already exists",
        "instance_type_in_zone_not_found": "Instance type in this zone not found",
        "instance_in_region_not_found": "Instance type in this region not found",
        "can_not_create_ressources": "You dont have access to provision instances",
        "instance_running_with_playbook": "Instance already running with this playbook",
        "project_not_found": "Project not found",
        "project_already_exists_gitlab": "Project already exists in Gitlab",
        "scion_not_supported": "This git host doesn't support the scion repositories: it has to be a gitness",
        "scion_storage_not_supported": "This git host can't choose the storage of a new scion repository: it needs gitness 1.10.2 or later",
        "scion_storage_without_scion": "Only a scion repository has a storage to choose",
        "scion_storage_refused": "The git host refused the storage of the repository: %(reason)s",
        "project_not_found_with_gitlab": "Project not found in Gitlab",
        "creation_project_error_with_gitlab": "Error when creating project in Gitlab",
        "gitlab_token_expired": "The gitlab token seems expired",
        "runner_not_found": "Runner not found",
        "project_deleted": "Project successfully deleted",
        "project_hold_active_instances": "Project still holds active instances",
        "project_has_no_playbooks": "Project has no playbooks",
        "project_name_missing": "Project name is missing",
        "invalid_yaml_value": "Invalid yaml value",
        "user_created": "User successfully created (a confirmation link has been sent by email)",
        "user_not_found": "User not found",
        "user_updated": "User successfully updated",
        "user_deleted": "User successfully deleted",
        "user_confirmed": "User successfully confirmed",
        "email_exist": "Email already exist",
        "success_confirmation_email": "Successfully sent confirmation email",
        "user_verified": "User successfully verified",
        "reset_password_success": "Successfully sent reset password email",
        "user_already_confirmed": "User already been confirmed",
        "wrong_password": "Wrong password",
        "confirm_token_mandatory": "The confirm token is required",
        "invalid_jwt_token": "Invalid jwt token",
        "technical_error": "Unexpected exception",
        "invalid_numeric_id": "Invalid numeric id",
        "invalid_instance_id": "Invalid instance id",        
        "invalid_ticket_id": "Invalid ticket id",        
        "bucket_not_found": "Bucket not found",
        "bucket_deleted": "Bucket successfully deleted",
        "2fa_method_not_found": "2FA method not found",
        "bucket_refreshed": "Bucket successfully refreshed",
        "provider_not_exist": "Provider does not exist",
        "unable_generate_consumption": "Unable to generate consumption",
        "environment_updated": "Environment successfully updated",
        "environment_deleted": "Environment successfully deleted",
        "environment_not_found": "Environment not found",
        "environment_name_missing": "Environment name is missing",
        "environment_path_missing": "Environment path is missing",
        "environment_roles_missing": "Main role isnt part of selected roles",
        "environment_missing": "Environment is missing",
        "path_already_exist": "Path already exists",
        "registry_deleted": "Registry successfully deleted",
        "registry_updated": "Registry successfully updated",
        "registry_not_found": "Registry not found",
        "registry_not_ready": "This registry isn't ready yet",
        "bucket_not_ready": "This bucket isn't ready yet",
        "no_dedicated_credentials": "This resource was created without an account of its own at its cloud provider (its owner in CWCloud doesn't matter): a key would also open the resources of the other users. Create a new one, which will have its keys, then copy the content to it",
        "no_credentials_to_explore": "There are no access key and secret key to read the content",
        "credentials_refused": "The cloud provider refused the keys: renew them",
        "object_not_found": "This file doesn't exist",
        "provide_object_path": "Please provide the path of a file",
        "invalid_cursor": "Invalid page",
        "registry_not_explorable": "The registries of this provider can't be explored",
        "image_not_found": "This image doesn't exist",
        "invalid_image_name": "Invalid name of image",
        "registry_credentials_to_renew": "This registry has no credentials for docker: renew its credentials to have some",
        "permission_denied": "Permission denied",
        "auth_failed": "Authentication failed",
        "account_not_confirmed": "Your account has not been confirmed yet: open the link in the confirmation email, or ask for a new one",
        "blocked_account": "Your account has been blocked",
        "missing_info_for_login": "Missing informations for login",
        "provide_bucket_name": "Please provide bucket name",
        "provide_emial": "Please provide an email",
        "bucket_type_not_exist": "Bucket type does not exist",
        "region_not_exist": "Region does not exist",
        "stack_exists": "Stack already exist",
        "provide_instance_name": "Please provide instance name",
        "provide_project_id_or_name_or_url": "Please provide a project id, name, or url",
        "provide_valid_root_dns_zone": "Please provide a valid root dns zone",
        "zone_not_exist": "zone does not exist",
        "playbook_exists": "Playbook already exist",
        "name_contains_invalid_characters": "Name contains invalid caracters",
        "name_is_long": "Name is too long",
        "provide_registry_name": "Please provide registry name",
        "registry_type_not_exist": "Registry type does not exist",
        "invalid_email": "Invalid email",
        "missing_info": "Missing informations",
        "invalid_code": "Invalid otp code",
        "verify_kubeconfig_file": "Please verify the kubeconfig file",
        "can_not_connect_to_cluster": "Couldn't connect to the cluster, verify if the cluster is running and accessible",
        "object_while_create_object": "Error has occured while creating the object",
        "no_premission_for_deployment": "You dont have permission to delete this deployment",
        "deployment_not_found": "Deployment not found",
        "can_not_delete_deployment_from_cluster": "Couldn't delete deployment from the cluster, but it has been deleted from the database",
        "api_key_not_found": "Api key not found",
        "api_key_deleted": "Api key successfully deleted",
        "can_not_selecte_environment_for_project": "Can't select a different environment for this project",
        "incomplete_zip": "Your postal code is incomplete",
        "invalid_expiry_year_past": "Your card's expiration year is in the past",
        "incomplete_cvc": "Your card's security code is incomplete",
        "incomplete_number": "Your card number is incomplete",
        "invalid_number": "Your card number is invalid",
        "disabled_email_service": "The emails are disabled",
        "not_emailapi": "The user is not granted for the email API",
        "not_faasapi": "The user is not granted for the FaaS API",
        "not_k8sapi": "The user is not granted for the k8s API",
        "not_iotapi": "The user is not granted for the IoT API",
        "not_correct_item": "The item is not correcty serialized",
        "bad_date_aaaammdd": "Bad date format (expected: YYYY/MM/DD ou YYYY-MM-DD)",
        "not_valid_email": "The email is not valid",
        "password_too_short": "The password is too short (at least 8 characters required)",
        "password_no_number": "The password must contain at least one number",
        "password_no_upper": "The password must contain at least one capital letter",
        "password_no_lower": "The password must contain at least one lowercase letter",
        "password_no_symbol": "The password must contain at least one special char",
        "instance_name_invalid": "The instance's name is invalid (it can only contains unaccentued letters and '-')",
        "user_id_or_email_mandatory": "The user's id or email is mandatory",
        "file_not_found": "File not found",
        "bucket_settings_not_configured": "Bucket settings are not configured",
        "bucket_upload_error": "Error when uploading file",
        "invalid_api_key": "Please provide a proper name for the api key",
        "faas_invalid_parameters": "Invalid parameters",
        "faas_not_found_function": "Function doesn't exists",
        "faas_not_found_invocation": "Invocation doesn't exists",
        "faas_not_found_trigger": "Trigger doesn't exists",
        "faas_language_not_supported": "Not supported language",
        "faas_not_write_right": "You have not the write right on this function",
        "faas_not_exec_right": "You have not the exec right on this function",
        "faas_not_admin": "You have to be admin for getting this resources",
        "faas_not_granted": "The FaaS feature is not granted for you",
        "faas_wrong_args_number": "Bad number of args for this function",
        "faas_not_same_args": "The args are not the same in the function definition",
        "faas_state_undefined": "The state is required",
        "faas_state_not_known": "Invalid state (not known)",
        "faas_invalid_function_id": "The function id is not valid",
        "faas_trigger_kind_not_supported": "The trigger's kind is invalid",
        "faas_function_not_found": "Function not found",
        "faas_function_protected": "You cannot delete a protected function",
        "cron_expr_invalid": "Not a valid crontab expr",
        "faas_function_name_missing": "Function name is required",
        "object_type_created": "Object type successfully created",
        "object_type_updated": "Object type successfully updated",
        "object_type_deleted": "Object type successfully deleted",
        "object_type_not_found": "Object type not found",
        "decoding_function_id_invalid": "The decoding function id is invalid",
        "decoding_function_id_not_found": "The decoding function id is not found",
        "trigger_id_invalid": "The trigger id is invalid",
        "trigger_not_found": "The trigger id is not found",
        "device_created": "Device successfully created",
        "decoding_function_key_should_be_named_data": "The decoding function key should be named 'data'",
        "decoding_function_has_more_than_one_argument": "The decoding function has more than one argument",
        "decoding_function_data_argument_not_found": "The decoding function 'data' argument is not found",
        "support_ticket_updated_successfully": "Support ticket updated successfully",
        "support_ticket_updated_failed": "Support ticket updated failed",
        "reply_not_found": "Reply not found",
        "user_not_allowed_to_update_reply": "User not allowed to update reply",
        "support_ticket_reply_deleted_successfully": "Support ticket reply deleted successfully",
        "support_ticket_reply_deleted_failed": "Support ticket reply deleted failed",
        "gitlab_url_not_available": "Gitlab url not available",
        "can_not_delete_instance_protected": "Can not delete a protected instance",
        "can_not_reboot_instance_protected": "Can not reboot a protected instance",
        "not_daasapi": "The user is not granted for the DaaS API",
        "not_daasapi_nor_k8sapi": "The user is not granted for the DaaS nor the k8s API",
        "not_implemented": "Not implemented",
        "dns_job_not_found": "The creation of this DNS record is unknown or too old",
        "dns_record_already_exists": "This DNS record already exists",
        "dns_record_not_found": "This DNS record doesn't exist anymore: reload the list",
        "dns_record_type_not_supported": "This provider doesn't support this type of DNS record",
        "dns_not_supported": "This provider doesn't manage DNS zones",
        "instance_not_supported": "This provider doesn't support instances",
        "bucket_not_supported": "This provider doesn't support buckets",
        "registry_not_supported": "This provider doesn't support registries",
        "unexpected_role_format": "Unexpected roles format",
        "can_not_get_roles": "Can not get roles from GitLab repository",
        "unexpected_chart_format": "Unexpected charts format",
        "can_not_get_helm_charts": "Can not get helm charts from GitLab repository",
        "user_no_2fa_methods": "User has no 2FA methods",
        "kubeconfig_not_found": "Kubeconfig not found",
        "cluster_not_found": "Cluster not found",
        "clusters_not_found": "Clusters not found",
        "cluster_info_failed": "Cluster info failed",
        "invalid_severity": "Invalid severity",
        "invalid_ticket_reply_id": "Invalid ticket or reply id",
        "ticket_not_found": "Ticket not found",
        "gitlab_issue_unavailable": "The GitLab issue of this ticket can't be read or created, check the access token of GitLab",
        "gitlab_issues_disabled": "The GitLab issues of the support tickets aren't configured",
        "ticket_deleted_successfully": "Ticket deleted successfully",
        "ticket_status_updated_successfully": "Ticket status updated successfully",
        "monitor_not_found": "Monitor not found",
        "max_monitors_reached": "Max monitors reached",
        "monitor_check_failed": "Monitor check failed",
        "invalid_http_status_code": "Invalid http status code",
        "invalid_tcp_url_format": "Invalid tcp url format",
        "not_monitorapi": "The user is not granted for the monitor API",
        "storage_kv_conflict": "Storage key-value already exists",
        "storage_kv_not_found": "Storage key-value not found",
        "not_storageapi": "The user is not granted for the storage API",
        "storage_kv_error": "Error retrieving Storage KV",
        "storage_kv_delete_error": "Error deleting Storage KV",
        "contact_form_not_found": "Contact form not found",
        "gibberish": "Email detected as spam: looks like gibberish",
        "low_confidence_lang": "Email detected as spam: low confidence in the detected language",
        "lang_not_allowed": "Email detected as spam: lang not allowed",
        "message_too_short": "Email detected as spam: message too short",
        "cf_rate_limiting": "You exceed the rate limiting, retry later..."
    },
    common: {
        ok: "OK",
        payload: {
            copy: "Copy the payload",
            copied: "Payload copied",
        },
        button: {
            create: "Create",
            add: "Add",
            import: "Import",
            delete: "Delete",
            update: "Update",
            save: "Save",
            unsave: "Unsave",
            search: "Search",
            return: "Return",
            send: "Send",
            generate: "Generate",
            edition: "Edition",
            edit: "Edit",
            preview: "Preview",
            download: "Download",
            upload: "Upload",
            showOptions: "Show options",
            advancedConfigurations: "Advanced configurations",
            copy: "Copy",
            reboot: "Reboot",
            delete2Fa: "Disable MFA/2FA",
            activate2Fa: "Enable MFA/2FA",
            verifyCode: "Verify Code",
            deleteU2f: "Delete your 2FA usb device",
            activateU2f: "Add 2FA usb device",
            run: "Run",
            goFullScreen: "Go full screen",
            goBack: "Go back",
            browseFiles: "Browse files",
            cancel: "Cancel",
            attachFile: "Attach file",
            seeOnGitlab: "See on Gitlab",
        },
        state: {
            copied: "Copied",
            uploaded: "Uploaded",
            edited: "Edited",
            inProgress: "In progress...",
        },
        fields: {
            userEmail: "User email",
        },
        word: {
            or: "Or",
            key: "Key",
            value: "Value",
            enter: "Enter",
            file: "file",
            webUi: "Web UI",
        },
        message: {
            copyMessage: "Copy the message",
            messageCopied: "Message copied to the clipboard",
            thisFieldIsRequired: "This field is required",
            pleaseEnterAnEmail: "Please enter an email",
            invalidEmail: "Invalid email",
            copied: "Copied",
            warning: "Warning",
            errorFetchingUsers: "Error fetching users",
        },
        table: {
            emptyRowsMessage: "No data available"
        },
        service: {
            serviceNotAvailable: "Service not available in region"
        },
        confirm: "Confirm",
        admin: {
            renewCredentials: "Renew"
        }
    },
    navbar: {
        provider: "Provider",
        region: "Region",
        switchMode: "Switch mode",
        logout: "Logout",
        language: "Language",
        settings: "Settings",
        credentials: "Credentials",
        support: "Support"
    },
    searchModal: {
        searchButton: "Search or go to ...",
        typeToSearch: "Type to search (↑↓ to navigate, Enter to select)...",
        noResultsFound: "No results found",
        startTypingToSearch: "Start typing to search..."
    },
    iam: {
        apikey: {
            generate: "Generate api key",
            downloadConfigFile: "Download config file",
            title: "Api keys",
            search: "Search",
            searchPlaceholder: "Search for an API key by name",
            generated: "Generated API key",
            warning: {
                part1: "WARNING. The Secret Key will be shown only once.",
                part2: "Make sure you save it securely."
            },
            message: {
                successDownloadConfigFile: "Config file successfully downloaded",
                copyValue: "Copy the API key value",
                valueCopied: "API key value copied to the clipboard",
            }
        },
        access: {
            generate: "Generate access",
            title: "Access",
            email: "Email",
            objectType: "Object Type"
        }
    },
    password: {
        reset: {
            notsame: "The passwords are not the same",
            input: "Enter your password",
            confirm: "Confirm your password",
            backToLoginQuestion: "Do you want to go back to login?",
            successMessage: "Password successfully reset",
            errorMessage: "An error occured while resetting your password",
        },
        forgotten: {
            successMessage: "A password reset link has been sent by email",
            notfound: "No account found with this email",
            inputEmail: "Enter your email"
        }
    },
    confirm: {
        title: "Confirm your account",
        description: "Enter your email to receive a new confirmation link.",
        messageSent: "The confirmation email has been sent with success",
        inputEmail: "Enter your email",
        successMessage: "User successfully confirmed",
        successConfirmDeviceMessage: "Device successfully confirmed",
    },
    cookies: {
        why: "This website uses cookies to ensure you get the best experience.",
        learnMore: "Learn more",
        understand: "I understand"
    },
    intro: {
        presentation: "This is the CWCloud web console",
        heroTitle: "Deploy, run and observe your cloud, in one place",
        wiki: {
            part1: "Check out our",
            part2: "documentation"
        },
    },
    login: {
        title: "Login",
        instruction: "Enter your email address and password.",
        email: "Email",
        password: "Password",
        button: "Login",
        contact: "Contact",
        question: "Don't have an account?",
        signup: "Register",
        forgottenpassword: "Forgot password?",
        goBackToLogin: "Go back to login",
        error: {
            accountNotActivated: "Your account isn't confirmed yet: open the link in the confirmation email we sent you."
        }
    },
    setup2fa: {
        title: "Setup 2FA/MFA authentication",
        scan: "Scan the QR code",
        key: "Key",
        account: "Account",
        cantScan: "Can't scan the code?",
        addManualDescription: "To add the entry manually, provide the following details to the application on your phone.",
        verificationCode: "Verification code",
        success: "Two factor authentication activated",
        verificationCodePlacehold: "Type the 6 digit verification code",
        error: "Wrong passcode, please try again.",
        instruction: {
            part1: "Follow",
            part2: "This procedure",
            part3: "So that you can setup your MFA"
        },
        usbPress: "Plug-in your USB device and press the button",
        withapp: "Sign-in with 2FA app"
    },
    multiFactorAuth: {
        title: "Two Factor authentication",
        description: "Enter the code from the two-factor app on your mobile device. If you've lost your device, you may enter one of your recovery codes.",
        verificationCode: "Verification Code",
        verificationCodePlacehold: "Type the 6 digit verification code",
        error: "Wrong code, please try again.",
        unauthorized: "You're not authenticated, please try to login again"
    },
    signup: {
        title: "Register",
        instruction: {
            part1: "Follow",
            part2: "This procedure",
            part3: "So that we can take into consideration your registration."
        },
        email: "Email *",
        company: "Company Name",
        acceptTerms: "Accept the",
        terms: "Terms of services",
        registrationNumber: "Registration Number",
        address: "Address",
        contactInformations: "Contact Informations",
        password: "Password *",
        passwordConfirmation: "Confirm your password *",
        button: "Register",
        question: "Already have an account?",
        login: "Login",
        error: {
            passwordsNotMatch: "Passwords didn't match",
            passwordsNotFound: "Please provide passwords",
            emailNotFound: "Please provide your email",
            acceptTerms: "You have to accept the terms of services in order to sign up"
        }
    },
    webCli: {
        title: "Web cli",
        welcome: "cwc runs in this terminal with your account. Type \"cwc --help\" to list its commands, or \"help\".",
        help: "cwc <command>   runs a command of cwc, with your account\nclear           clears the screen (or Ctrl+L)\nhelp            shows this help\nexit            closes the terminal\n\n↑ and ↓ browse the history, Ctrl+C stops the running command.\nThe temporary API key of cwc is deleted when the terminal is closed.",
        notFound: "%(command)s: command not found. Only cwc, clear, help and exit are available here.",
        operator: "The pipes, redirections and other operators of a shell aren't available here. Put quotes around the argument if it's a text.",
        quote: "A quote isn't closed.",
        loading: "Loading cwc...",
        running: "Running",
        ready: "Ready",
        missing: "cwc isn't available on this console.",
        loadFailed: "cwc couldn't be started: %(reason)s",
        downloaded: "%(name)s: downloaded by the browser",
        output: "Output of the terminal",
        input: "Command",
        stop: "Stop the command",
        clear: "Clear the screen",
        close: "Close",
    },
    sidebar: {
        administration: "Administration",
        webCli: "Web cli",
        showPanel: "Show panel",
        hidePanel: "Hide panel",
        dashboard: "Dashboard",
        projects: "Projects",
        instances: "Instances",
        k8sApplications: "K8s applications",
        buckets: "Buckets",
        registries: "Registries",
        manageEmails: {
            title: "Emails",
            send: "Sending emails",
            contactForm: {
                all: "Contact forms",
                add: "Add contact from"
            }
        },
        functions: {
            title: "Serverless",
            overview: "Overview",
            add: "Add new function"
        },
        invocations: {
            overview: "Invocations"
        },
        triggers: {
            overview: "Triggers"
        },
        manageUsers: {
            title: "Manage users",
            overview: "Overview",
            add: "Add"
        },
        manageEnvironments: {
            title: "Environments",
            overview: "Overview",
            add: "Add"
        },
        manageSupport: {
            title: "Manage support",
        },
        manageInstances: {
            title: "Manage instances",
            overview: "Overview",
            add: "Add"
        },
        manageDnsRecords: {
            title: "Manage DNS",
            overview: "Overview",
            add: "Add"
        },
        manageFunctions: {
            title: "Serverless"
        },
        manageProjects: {
            title: "Manage projects",
            overview: "Overview",
            add: "Add"
        },
        manageSecurity: {
            title: "Security",
            ips: "IP addresses",
            audit: "Audit trail"
        },
        manageApiKeys: {
            title: "API keys",
            overview: "Overview",
            add: "Add"
        },
        manageBuckets: {
            title: "Manage buckets",
            overview: "Overview",
            add: "Add"
        },
        manageRegistries: {
            title: "Manage registries",
            overview: "Overview",
            add: "Add"
        },
        kubernetes: {
            title: "Kubernetes",
            clusters: "Clusters",
            environments: "Environments",
        },
        iot: {
            title: "IoT",
            overview: "Overview",
            devices: "Devices",
            addObjectType: "Add object type",
            addDevice: "Add device",
            addData: "Add data",
        },
        observability: {
            title: "Observability",
            monitors: "Monitors",
            addMonitor: "Add monitor",
        },
        kvStorage: {
            title: "Key-Value storage",
            overview: "Overview",
            create: "Create new KV"
        },
        manageCwai: {
            title: "CWAI Analytics",
        }
    },
    dashboard: {
        settings: {
            userInformations: "User informations",
            passwordManagement: "Password management",
            input: {
                email: "Email",
                address: "Address",
                companyName: "Company name",
                registrationNumber: "Registration number",
                contactInformations: "Contact informations",
                oldPassword: "Old password",
                newPassword: "New password",
                confirmPassword: "Confirm Password",
            },
            security: "Security",
            messages: {
                successDelete2Fa: "2Factor authentification successfully deleted",
            }
        },
        modal: {
            powerModal: {
                title: "%(status)s instance",
                message: "Are you sure you want to %(status)s your instance",
                button: "%(status)s"
            },
            rebootModal: {
                title: "Reboot Instance",
                message: "Are you sure you want to Reboot your instance",
                button: "Reboot"
            },
            protectionModal: {
                title: "Instance protection",
                protectMessage: "Are you sure you want to protect",
                unprotectMessage: "Are you sure you want to unprotect",
                buttons: {
                    protect: "Protect",
                    unprotect: "Unprotect"
                }
            },
            delete: {
                resource: "Are you sure you want to delete your",
                all: "Are you sure you want to delete all selected resources?"
            }
        },
        table: {
            id: "Id",
            createdAt: "Created at",
            updatedAt: "Updated at",
            actions: "Actions",
            filter: "Filter",
            run: "Run",
            schedule: "Schedule",
            function: "Function",
            objectType: "Object type",
            device: "Device",
            args: "Args",
            owner: "Owner",
            state: "State",
            visibility: "Visibility",
            public: "Public",
            private: "Private",
            active: "Active",
            inactive: "Inactive",
        },
        userDashboard: {
            resourceOverview: {
                title: "Resource overview",
                projects: "Projects",
                instances: "Instances",
                buckets: "Buckets",
                registries: "Registries",
                k8sApplications: "K8s applications",
                functions: "Serverless Functions",
                noFlagsActivated: "Please ask via support to enable at least one of the following features: DaaS, K8S or FaaS"
            },
            availableEnvironments: {
                title: "Available environments",
                noEnvironments: "No environments available",
                searchPlaceholder: "Search an environment by name",
                seeMore: "View more",
                vmSubtitle: "VM envrionments",
                k8sSubtitle: "Kubernetes environments",
                vm: "VM",
                k8s: "K8S"
            },
            consumptions: {
                title: "Consumption",
                currentConsumptions: "Current month consumption",
                unpayedConsumptions: "Unpayed consumptions"
            }
        },
        addEnvironement: {
            mainTitle: "Create New Environment",
            back: "Back to environments",
            argsTitle: "Arguments",
            argsDescription: "Add your custom arguments",
            inputs: {
                template: {
                    title: "Environment template",
                    readme: "Documentation",
                },
                documentation: {
                    title: "Documentation"
                },
                name: {
                    title: "Name",
                    placeholder: "Put the environment name"
                },
                path: {
                    title: "Path",
                    placeholder: "Put the environment path"
                },
                subdomains: {
                    title: "Sub Domains",
                    placeholder: "Put a subdomain name",
                    addModalTitle: "Add subdomain",
                    editModalTitle: "Edit subdomain",
                    noSubdomains: "There are no subdomains yet."
                },
                mainRole: {
                    title: "Main role",
                    placeholder: "Choose the environment main role"
                },
                description: {
                    title: "Description",
                    placeholder: "Put the environment description"
                },
                logo_url: {
                    title: "Logo URL",
                    placeholder: "Put the environment logo url"
                },
                privacy: {
                    title: "Do you want to keep it private?"
                },
                roles: {
                    title: "Select your list of roles"
                }
            },
            message: {
                successAdd: "Environment created successfully"
            },
        },
        trigger: {
            title: {
                main: "Function's triggers",
                single: "Function's trigger",
            },
            allTriggers: "All triggers",
            truncate: "Clear all triggers",
            message: {
                successCreation: "Trigger successfuly created",
                successDelete: "Trigger successfuly deleted",
                successMultiDelete: "Triggers successfully deleted",
                successTruncate: "All triggers cleared with success",
                successCopyTriggerId: "Trigger Id is copied successfully",
                invalidExecutionTime: "Invalid execution time",
                executionTimeInThePast: "Execution time is in the past",
                emptyMessage: "No triggers available"
            },
            inputs: {
                triggerKind: {
                    title: "Trigger kind"
                },
                name: {
                    title: "Name",
                    placeholder: "Put the trigger's name"
                },
                cronExpr: {
                    title: "Cron expr",
                    placeholder: "Put the triggers's crontab expr"
                },
                executionTime: {
                    title: "Execution time"
                }
            },
            table: {
                name: "Name",
                kind: "Kind",
                cronExpr: "Cron expr"
            },
            cronExpr: {
                everyMinute: "Every minute",
                everyHour: "Every hour",
                everyDay: "Every day",
                everyWeek: "Every week",
                everyMonth: "Every month"
            },
            actions: {
                copyTriggerId: "Copy trigger id"
            }
        },
        invocation: {
            title: {
                main: "Function's invocations",
                single: "Function's invocation",
            },
            allInvocations: "All invocations",
            truncate: "Clear all invocations",
            message: {
                successDelete: "Invocation successfuly deleted",
                successTruncate: "All invocations cleared with success",
                successInvoked: "Function invoked with success",
                noInvocations: "There's no invocations yet",
                errorInvoked: "An error occured while invoking the function",
                inProgress: "In progress",
            },
            table: {
                state: "State",
                result: "Result",
                invoker: "Invoker",
                time: "Invocation time"
            },
            args: {
                placeholder: "Put the arg's value here"
            },
            actions: {
                rerunInvocation: "Re-run invocation"
            }
        },
        function: {
            title: {
                main: "Serverless functions",
                add: "Create a function",
                overview: "Update function"
            },
            add: "Add a serverless function",
            call: "Call a serverless function",
            import: "Import a serverless function",
            back: "Back to serverless functions",
            state: {
                lowCode: {
                    title: "Low Code"
                }
            },
            is_public: "Public endpoint",
            is_protected: "Protected function",
            is_unprotected: "Unprotected function",
            by: "by",
            inputs: {
                name: {
                    title: "Name",
                    placeholder: "Put the function's name"
                },
                owner: {
                    title: "Function owner (optional)",
                    placeholder: "Select the user you want to assign the function to"
                },
                language: {
                    title: "Language"
                },
                code: {
                    title: "Code"
                },
                blockly: {
                    title: "Blockly"
                },
                args: {
                    title: "Arguments",
                    name: "Argument name",
                    placeholder: "Put the arg's name",
                    addModalTitle: "Add argument",
                    editModalTitle: "Edit argument",
                    noArgs: "There are no arguments yet."
                },
                env_vars: {
                    title: "Environment variables",
                    addModalTitle: "Add environment variable",
                    editModalTitle: "Edit environment variable",
                    envVarName: "Name of the variable",
                    envVarValue: "Value of the variable",
                    noEnvVars: "There are no variables yet.",
                },
                callbacks: {
                    title: "Callbacks",
                    addModalTitle: "Add callback",
                    editModalTitle: "Edit callback",
                    callbackType: "Type",
                    callbackEndpoint: "Callback's endpoint",
                    callbackPort: "Port",
                    callbackToken: "Callback's token",
                    callbackClientId: "Client id",
                    callbackUserData: "User data",
                    callbackUsername: "Username",
                    callbackPassword: "Password",
                    callbackSubscription: "Subscription",
                    callbackTopic: "Topic",
                    callbackQos: "QoS",
                    certificatesRequiredQuestion: "Do you want to add certificates?",
                    callbackIotHubCertificate: "IoT Hub certificate",
                    callbackDeviceCertificate: "Device certificate",
                    callbackDeviceKeyCertificate: "Device key certificate",
                    noCallbacks: "There are no callbacks yet."
                },
                regexp: {
                    title: "Regexp validation",
                    placeholder: "Put the regexp for argument's validation here"
                },
                callFunction: {
                    title: "Call a function",
                    placeholder: "Select a function"
                }
            },
            message: {
                successAdd: "Function created successfully",
                successDelete: "Function successfully deleted",
                successMultiDelete: "Functions successfully deleted",
                successUpdate: "Function successfully updated",
                successExport: "Function successfully exported",
                successImport: "Function successfully imported",
                successCopyId: "Function id copied with success",
                successCopyIp: "Public IP copied with success",
                errorImport: "An error occured while importing the function",
                emptyMessage: "No functions available",
                createMessage: "Create your first function",
                blocklyWarning: "Beware! Once you click below, you will override your code with code generated from blockly.",
                searchbartip: "Tip: you can filter the functions by their language by writing ':' before the name of the language in the search bar",
                unsavedChangesWarning: "You have unsaved changes, do you want to leave the page?",
                blocklyBreakingChanges: "Blockly workspace cannot read the custom blocks provided",
                blocklyInitError: "An error occured while initializing the blockly workspace",
                successProtect: "Function protected successfully",
                successUnprotect: "Function unprotected successfully",
                errorToggleProtection: "An error occured while toggling the callback protection"
            },
            actions: {
                copyFunctionId: "Copy function id",
                protect: "Protect function",
                unprotect: "Unprotect function"
            },
            table: {
                name: "Name",
                language: "Language"
            }
        },
        kv: {
            overview: {
                mainTitle: "Key-Value storage",
                addKV: "Add new KV",
                emptyMessage: "No KV found",
                createMessage: "Create a new KV",
            },
            addKV: {
                mainTitle: "Create new Key-Value storage",
                back: "Back to KV storage",
                inputs: {
                    key: {
                        title: "Key",
                        placeholder: "Enter a key name",
                        subtitle: "Enter a unique identifier for your key-value pair"
                    },
                    payload: {
                        title: "Payload",
                        placeholder: "{\"key\": \"value\"}",
                        subtitle: "Enter your JSON payload"
                    },
                    ttl: {
                        title: "Time to Live (Optional)",
                        placeholder: "Enter TTL in hours",
                        subtitle: "Specify how long the key-value should be stored (in hours). Leave empty for permanent storage."
                    }
                }
            },
            editKV: {
                mainTitle: "Edit Key-Value storage",
                back: "Back to KV storage",
                inputs: {
                    key: {
                        title: "Key",
                        placeholder: "Enter a key name",
                        subtitle: "Enter a unique identifier for your key-value pair"
                    },
                    payload: {
                        title: "Payload",
                        placeholder: "{\"key\": \"value\"}",
                        subtitle: "Enter your JSON payload"
                    },
                    ttl: {
                        title: "Time to Live (Optional)",
                        placeholder: "Enter TTL in hours",
                        subtitle: "Specify how long the key-value should be stored (in hours). Leave empty for permanent storage."
                    }
                }
            },
            table: {
                id: "Id",
                key: "Key",
                payload: "Payload",
                source: "Source",
                ownedBy: "Owned by",
                ttl: "TTL (hours)",
                createdAt: "Created at",
                updatedAt: "Updated at",
            },
            inputs: {
                source: {
                    title: "Source",
                    all: "All",
                }
            },
            name: "KV Entry",
            message: {
                errorFetchEntries: "Error fetching KV entries",
                successDelete: "KV entry deleted successfully",
                errorDelete: "An error occured while deleting the KV entry",
                successDeleteMultiple: "KV entries deleted successfully",
                emptyMessage: "No KV entries available",
                createMessage: "Create your first KV entry",
                successAdd: "KV created successfully",
                errorAdd: "Error creating KV",
                invalidJson: "Invalid JSON format",
                successUpdate: "KV updated successfully",
            }
        },
        cwai: {
            mainTitle: "CwAI Chat",
            model: {
                title: "Model",
                placeholder: "Write the model"
            },
            prompt: {
                title: "Your prompt",
                placeholder: "Write your prompt"
            },
            send: "Send",
            answer: "Cwai answer",
            regenerate: "Regenerate response",
            helpText: "How can I help you today?",
            conversationHistory: "Conversation history",
            newConversation: "New conversation",
            noConversations: "No conversations available",
            emptyConversation: {
                title: "This conversation is now empty",
                message: "Restart a new conversation by providing a new prompt."
            },
            searchConversations: "Search conversations by title...",
            searchResults: "Search results",
            noSearchResults: "No search results",
            messages: {
                conversationDeletedSuccess: "Conversation deleted successfully",
                conversationRenamedSuccess: "Conversation renamed successfully",
                promptDeletedSuccess: "Prompt deleted successfully",
            },
            actions: {
                regenerateResponse: "Regenerate response",
                editPrompt: "Edit prompt",
                deletePrompt: "Delete prompt",
            },
            features: {
                title: "Features",
                featureAskQuestion: {
                    title: "Ask questions",
                    description: "Get instant answers to your queries"
                },
                featureDraftContent: {
                    title: "Draft content",
                    description: "Generate text for various purposes"
                },
                featureGetIdeas: {
                    title: "Get ideas",
                    description: "Brainstorm solutions to problems"
                },
                featureSwitchModels: {
                    title: "Switch Models",
                    description: "Toggle between multiple AI models"
                }
            },
            promptTime: {
                today: "Today",
                yesterday: "Yesterday",
                lastWeek: "Previous 7 days",
                lastMonth: "Previous 30 days",
                older: "Older"
            }
        },
        sendEmail: {
            mainTitle: "Send an email",
            from: {
                title: "Expeditor",
                placeholder: "Put the expeditor email"
            },
            to: {
                title: "Recipient",
                placeholder: "Put the recipient email"
            },
            subject: {
                title: "Subject",
                placeholder: "Put the subject"
            },
            content: "Email content",
            templated: "Using the CWCloud template?",
            success: "Email successfully sent",
            send: "Send"
        },
        iot: {
            back: "Back to IoT overview",
            objectTypesOverview: {
                mainTitle: "Object types",
            },
            devicesOverview: {
                mainTitle: "Devices",
            },
            addObjectType: {
                mainTitle: "Create new object type",
            },
            updateObjectType: {
                mainTitle: "Update object type",
            },
            addDevice: {
                mainTitle: "Create new device",
            },
            addData: {
                mainTitle: "Add data",
            },
            importObjectType: {
                mainTitle: "Import object type",
            },
            state: {
                graphicMode: {
                    title: "Graphic mode"
                },
                editorMode: {
                    title: "Editor mode"
                }
            },
            message: {
                createObjectTypeMessage: "Create your first object type",
                createDeviceMessage: "Create your first device",
                objectTypeEmptyMessage: "No object types available",
                deviceEmptyMessage: "No devices available",
                successAddObjectType: "Object type successfully created",
                successCopyObjectTypeId: "Object type id copied with success",
                successDeleteObjectType: "Object type successfully deleted",
                successDeleteObjectTypes: "Object types successfully deleted",
                successUpdateObjectType: "Object type successfully updated",
                successAddDevice: "Device successfully created",
                successCopyDeviceId: "Device id copied with success",
                successDeleteDevice: "Device successfully deleted",
                successAddData: "Data successfully added",
                successImportObjectType: "Object type successfully imported",
                successExportObjectType: "Object type successfully exported",
                confirmationEmailSent: "A confirmation email has been sent to the device owner (username address) to activate the device",
                errorDeleteObjectType: "An error occured while deleting the object type",
                errorUpdateObjectType: "An error occured while updating the object type",
                errorDeleteDevice: "An error occured while deleting the device",
                errorImportObjectType: "An error occured while importing the object type",
                errorExportObjectType: "An error occured while exporting the object type",
            },
            inputs: {
                is_public: "Public",
                name: {
                    title: "Name",
                    placeholder: "Put the object type name"
                },
                decodingFunction: {
                    title: "Decoding function",
                    placeholder: "Put the serverless function id"
                },
                triggers: {
                    title: "Triggers",
                    noTriggers: "There are no triggers yet.",
                    triggerId: {
                        name: "Trigger id",
                        placeholder: "Put the trigger id"
                    },
                    addModalTitle: "Add trigger",
                    editModalTitle: "Edit trigger",
                },
                ownerEmail: {
                    title: "Owner email",
                    placeholder: "Put the owner email"
                },
                objectTypeId: {
                    title: "Object type id",
                    placeholder: "Put the object type id"
                },
                username: {
                    title: "Username",
                    placeholder: "Put the the owner email"
                }
            },
            table: {
                name: "Name",
                decodingFunctionId: "Decoding function id",
                objectTypeId: "Object type id",
            },
            actions: {
                copyObjectTypeId: "Copy object type id",
                copyDeviceId: "Copy device id",
                pairDevice: "Pair device",
            }
        },
        environmentOverview: {
            mainTitle: "Update New Environment",
            back: "Back to environments",
            createdAt: "Created at",
            inputs: {
                name: {
                    title: "Name",
                    placeholder: "Put the environment name"
                },
                path: {
                    title: "Path",
                    placeholder: "Put the environment path"
                },
                logo_url: {
                    title: "Logo URL",
                    placeholder: "Put the environment logo url"
                },
                mainRole: {
                    title: "Main role",
                    placeholder: "Choose the environment main role"
                },
                description: {
                    title: "Description",
                    placeholder: "Put the environment description"
                },
                privacy: {
                    title: "Do you want to keep it private?"
                },
                roles: {
                    title: "Modify your list of roles"
                }
            },
            message: {
                successDelete: "Environment successfully deleted",
                successUpdate: "Environment successfully updated"
            }
        },
        addInstance: {
            mainTitle: "Create new instance",
            back: "Back to instances",
            inputs: {
                search: {
                    title: "Search for an instance",
                    placeholder: "Instance name or IP address"
                },
                name: {
                    title: "Choose your instance name",
                    subtitle: "You must enter your project name.",
                    placeholder: "Instance name",
                    hint: "You must enter an instance name"
                },
                type: {
                    title: "Select a Type",
                    subtitle: "Choose your instance type"
                },
                project: {
                    title: "Select your project",
                    subtitle: "Choose your project that will be associated with this instance"
                },
                addProject: {
                    title: "Add new project"
                },
                dns: {
                    title: "Select the dns zone",
                    subtitle: "Choose the dns zone that will be associated with this instance"
                },
                environment: {
                    title: "Select your environment",
                    subtitle: "Choose your environment"
                },
                zone: {
                    title: "Choose your availability zone",
                    subtitle: "You must enter your availability zone.",
                    placeholder: "Select a zone"
                }
            },
            message: {
                successAdd: "Instance created successfully"
            }
        },
        attachInstance: {
            mainTitle: "Attach new instance to",
            back: "Back to projects",
            inputs: {
                instance: {
                    title: "Select your instance",
                },
                playbook: {
                    title: "Select your instance",
                    subtitle: "Choose the instance that you want to recreate",
                    project: "Project",
                    instanceName: "Instance Name"
                },
                zone: {
                    title: "Choose your availability zone",
                    subtitle: "You must enter your availability zone.",
                    placeholder: "Select a zone"
                },
                type: {
                    title: "Select a Type",
                    subtitle: "Choose your instance type"
                },
                dns: {
                    title: "Select the dns zone",
                    subtitle: "Choose the dns zone that will be associated with this instance"
                },
            },
            message: {
                successAdd: "Instance created successfully"
            }
        },
        addRegistry: {
            mainTitle: "Create new registry",
            back: "Back to registries",
            inputs: {
                name: {
                    title: "Choose your registry name",
                    subtitle: "You must enter your project name.",
                    placeholder: "Registry name",
                    hint: "You must enter a registry name"
                },
                type: {
                    title: "Select a Type",
                    subtitle: "Choose your registry type"
                },
                email: {
                    title: "Enter user email address",
                    subtitle: "The email in which the bucket will be affected to.",
                    feedback: "You must enter the owner email.",
                    placeholder: "Email"
                }
            },
            message: {
                successAdd: "Registry created successfully"
            },
            errors: {
                missingEmailInput: "Email is required",
            }
        },
        addBucket: {
            mainTitle: "Create new bucket",
            back: "Back to buckets",
            inputs: {
                name: {
                    title: "Choose your bucket name",
                    subtitle: "You must enter your project name.",
                    placeholder: "Bucket name",
                    hint: "You must enter a bucket name"
                },
                type: {
                    title: "Select a Type",
                    subtitle: "Choose your bucket type"
                },
                email: {
                    title: "Enter user email address",
                    subtitle: "The email in which the bucket will be affected to.",
                    feedback: "You must enter the owner email.",
                    placeholder: "Email"
                }
            },
            message: {
                successAdd: "Bucket created successfully"
            },
            errors: {
                missingEmailInput: "Email is required",
            }
        },
        adminIps: {
            title: "IP addresses",
            subtitle: "Every IP address seen by the API, its geolocation and the users behind it. An IP address used by an admin account can't be banned.",
            ip: "IP address",
            location: "Location",
            org: "Organization / ISP",
            users: "Users",
            days: "Days seen",
            anonymous: "Anonymous",
            firstSeen: "First seen",
            lastSeen: "Last seen",
            status: "Status",
            allowed: "Allowed",
            bannedStatus: "Banned",
            ban: "Ban",
            unban: "Unban",
            banAnIp: "Ban an IP address",
            banTitle: "Ban an IP address",
            reason: "Reason",
            banned: "IP address banned",
            unbanned: "IP address unbanned",
            adminLinked: "Used by an admin account: can't be banned",
            refreshGeo: "Refresh the geolocation",
            noGeo: "No geolocation",
            auditTrail: "Audit trail",
            copy: "Copy the IP address",
            copied: "IP address copied",
            search: "Search",
            searchPlaceholder: "IP, email, country, city, organization, ban reason...",
            filter: { all: "All", banned: "Banned", allowed: "Allowed" },
            stats: { total: "IP addresses", banned: "Banned", seenToday: "Seen today", newToday: "New today" },
            empty: "No IP address",
            filteredByUser: "Filtered on the user",
            clearFilter: "clear",
            userTitle: "IP addresses",
            userEmpty: "This user hasn't been seen with any IP address yet",
            seeAll: "See all",
        },
        adminAudit: {
            title: "Audit trail",
            subtitle: "Every write request made on the API (who, what, from where, with which result) and the IP events (first seen, ban, unban).",
            date: "Date",
            user: "User",
            anonymous: "Anonymous",
            action: "Action",
            status: "Status",
            ip: "IP address",
            details: "Details",
            search: "Search",
            searchPlaceholder: "Email, path, IP, CID...",
            from: "From",
            to: "To",
            reset: "Reset",
            copied: "CID copied",
            empty: "No audit entry",
            filteredByUser: "Filtered on the user",
            clearFilter: "clear",
        },
        adminApiKeys: {
            title: "Users' API keys",
            resource: "API key",
            add: "Create an API key for a user",
            addSubtitle: "The key is generated for the chosen user: hand it over, its secret is only shown once.",
            user: "User (email)",
            userHint: "The user the key is created for",
            name: "Name",
            createdAt: "Created at",
            empty: "There is no API key yet",
            deleted: "API key deleted",
        },
        addProject: {
            mainTitle: "Create new project",
            back: "Back to projects",
            inputs: {
                name: {
                    title: "Choose your project name",
                    subtitle: "You must enter your project name.",
                    placeholder: "Project name"
                },
                type: {
                    title: "Select a Type",
                    subtitle: "Choose your project type, vm for instance or k8s for kubernetes clusters management",
                },
                email: {
                    title: "Enter user email address",
                    subtitle: "The email in which the instance will be affected to.",
                    feedback: "You must enter the owner email.",
                    placeholder: "Email"
                },
                showOptions: {
                    button: "Show options",
                    title: "Chose your own Gitlab workspace",
                    subtitle: "By opening this section you can customize where you want your project to be created"
                },
                repositoryType: {
                    title: "Choose the type of the repository",
                    subtitle: "Git, or scion: a source control made for AI agents, which needs a gitness host. The instances and the deployments work with both."
                },
                scionStorage: {
                    title: "Choose where the repository is kept",
                    subtitle: "The secret key is only sent to the gitness host, which encrypts it",
                    inherited: "Inherited: the storage of the closest group which has chosen one, or else the disk of gitness",
                    disk: "Disk of gitness",
                    s3: "Object storage (S3): a bucket of AWS, Scaleway, OVHcloud, MinIO...",
                    endpoint: "Endpoint (empty for AWS)",
                    region: "Region",
                    bucket: "Bucket (it must exist)",
                    folder: "Folder in the bucket (optional)",
                    access_key: "Access key",
                    secret_key: "Secret key"
                },
                gitlabHost: {
                    title: "Gitlab host",
                    subtitle: "The host of the gitlab server (this must be a URL)",
                    placeholder: "host"
                },
                accessToken: {
                    title: "Access Token",
                    subtitle: "In order to create the project and add required configurations, you have to provide a valid access token of your account (make sure this scopes are activated: api, read_api,read_repository,write_repository)",
                    placeholder: "Access token"
                },
                gitUsername: {
                    title: "Git username",
                    subtitle: "Provide your username registered in the gitlab application",
                    placeholder: "Username"
                },
                namespace: {
                    title: "Namespace",
                    subtitle: "Provide the namespace id (Group ID) in which the project will be created (make sure you have all access to this group)",
                    placeholder: "Group ID"
                },
            },
            message: {
                successAdd: "Project created successfully"
            }
        },
        addUser: {
            mainTitle: "Create new user",
            back: "Back to users",
            inputs: {
                email: {
                    placeholder: "Email"
                },
                password: {
                    placeholder: "Password"
                },
                companyName: {
                    placeholder: "Company name"
                },
                registrationNumber: {
                    placeholder: "Registration number"
                },
                address: {
                    placeholder: "Address"
                },
                contactInformations: {
                    placeholder: "Contact informations"
                },
                access: {
                    title: "Access",
                    adminAccess: "Admin",
                    userAccess: "User"
                },
                disableEmails: {
                    title: "Disable emails"
                }
            },
            errors: {
                missingEmailInput: "Email is required",
                missingPasswordInput: "Password is required"
            },
            message: {
                successAdd: "User successfully added"
            }
        },
        instanceOverview: {
            back: "Back to instances",
            fields: {
                title: "Instance informations",
                status: "Status",
                environment: "Environment",
                type: "Type",
                availabilityZone: "Availability Zone",
                cores: "Cores",
                ram: "RAM",
                disk: "Disk",
                bandwidth: "Bandwidth",
                volumes: "Volumes",
                localStorage: "Local Storage",
                publicIp: "Public IP",
                project: "Project",
                deleteTitle: "Delete Instance",
                warning: "Warning",
                deleteDescription: "This action will delete all your volumes and data located on your storage server. Note that your instance must be powered on or stopped to be deleted."
            },
            buttons: {
                open: "Open instance",
                reboot: "Reboot instance",
                delete: "Delete instance",
                refresh: "Refresh instance",
                refreshInProgress: "Refresh in progress",
                powerOn: "Power on instance",
                powerOff: "Power off instance",
                successRefresh: "Instance state successfully refreshed",
                protect: "Protect instance",
                unprotect: "Unprotect instance",
                upgradeOffer: "Upgrade offer"
            },
            upgradeOffer: {
                title: "Upgrade offer",
                current: "Current type:",
                newType: "New type",
                loading: "Loading...",
                noType: "No type available",
                databaseOnly: "Only the type recorded in CWCloud is changed: the server itself isn't resized at the provider.",
                save: "Save"
            },
            message: {
                successDelete: "Instance successfully deleted",
                successUpdate: "Instance successfully updated",
                successRefresh: "Instance state successfully refreshed"
            }
        },
        registryOverview: {
            back: "Back to registries",
            docker: {
                title: "Docker login",
                description: "The commands to push your images with the docker cli.",
                show: "Get the docker credentials",
                expires: "This password is valid until",
                permanent: "This password doesn't expire: it changes when you renew the credentials."
            },
            labels: {
                registryId: "Registry ID",
                registryEndpoint: "Registry endpoint",
                accessKey: "Access key",
                secretKey: "Secret key",
            },
            fields: {
                title: "Registry informations",
                status: "Status",
                type: "Type",
                region: "Region",
                deleteTitle: "Delete registry",
                transferTitle: "Transfer registry",
                warning: "Warning",
                deleteDescription: "This action will delete all your images on the registry.",
                transferDescription: "This action will transfer all your images on the registry."
            },
            buttons: {
                open: "Open",
                reboot: "Reboot",
                delete: "Delete registry",
                transfer: "Transfer registry",
                refresh: "Refresh"
            },
            message: {
                successDelete: "Registry successfully deleted",
                successUpdate: "Registry successfully updated",
                successRefresh: "Registry successfully refreshed",
            }
        },
        explorer: {
            explore: "Explore",
            refresh: "Refresh",
            more: "Load more",
            loading: "Loading...",
            empty: "There is nothing here.",
            copyPull: "Copy the docker pull command",
            bucket: {
                back: "Back to the bucket",
                title: "Bucket content",
                description: "The folders and the files of your bucket."
            },
            registry: {
                back: "Back to the registry",
                title: "Registry content",
                description: "The images of your registry, with their digests and their tags."
            },
            table: {
                name: "Name",
                size: "Size",
                updated: "Updated at",
                actions: "Actions",
                image: "Image",
                digest: "Digest",
                tags: "Tags"
            }
        },
        bucketOverview: {
            back: "Back to buckets",
            fields: {
                title: "Bucket informations",
                status: "Status",
                type: "Type",
                region: "Region",
                deleteTitle: "Delete bucket",
                transferTitle: "Transfer bucket",
                warning: "Warning",
                deleteDescription: "This action will delete all your volumes and data located on your bucket.",
                transferDescription: "Transfering the bucket will make it inaccessible in the future."
            },
            buttons: {
                open: "Open",
                reboot: "Reboot",
                delete: "Delete bucket",
                createKeys: "Create the keys",
                transfer: "Transfer bucket",
                refresh: "Refresh"
            },
            message: {
                successDelete: "Bucket successfully deleted",
                successUpdate: "Bucket successfully updated",
                successCreateKeys: "The keys of the bucket have been created",
                successRefresh: "Bucket state successfully refreshed",
            }
        },
        contact: {
            title: "Contact",
            inputs: {
                email: "Email",
                subject: "Subject",
                message: "Message"
            },
            message: {
                missingEmail: "Email is missing",
                missingSubject: "Subject is missing",
                missingMessage: "Message is missing",
                success: "Successfully send contact email"
            }
        },
        support: {
            addNewTicket: "Open a new support ticket",
            editTicket: "Edit ticket",
            editTicketReply: "Edit ticket reply",
            selectedProduct: "Selected Product",
            selectProduct: "Select Product",
            severityText: "Severity",
            ticketTitle: "Ticket title",
            openedTickets: "Opened",
            waitingTickets: "Waiting",
            closedTickets: "Closed",
            selectSeverity: "Select severity",
            createdBy: "Created by",
            back: "Back to tickets",
            description: "Description",
            dragAndDrop: "Drag & drop files here, or click to select files",
            reply: "Reply",
            awaitCustomer: "Await customer",
            awaitAgent: "Await agent",
            successDelete: "Ticket successfully deleted",
            issueCreated: "The GitLab issue was missing, it has been created again",
            successMultiDelete: "Tickets successfully deleted",
            updateFromKeyboardTip: "Quick tip: Press Ctrl + Enter to reply directly from the keyboard",
            closed: "Closed",
            enterMessage: "Enter your message",
            severity: {
                low: 'Low',
                medium: 'Medium',
                high: 'High'
            },
            table: {
                id: "Ticket ID",
                subject: "Title",
                created_at: "Created",
                selected_product: "Product",
                last_update: "Last update",
                created_by: "Created by",
            },
            message: {
                message_deleted: "This message has been deleted",
            },
            attachedFiles: "Attached files",
            download: "Download",
            loadingPreview: "Loading the preview...",
            enlarge: "Click to enlarge",
        },
        adminRegistriesPage: {
            title: "Registries",
            description: "Below here's a list of your registries",
            createInstance: "Create a new registry",
            addInstance: "Add new registry",
            learnMore: "Learn more",
            emptyMessage: "There is no registries right now.",
            createMessage: "Create your first registry",
            table: {
                id: "ID",
                name: "Name",
                size: "Size",
                status: "Status",
                created: "Created",
                actions: "Actions",
                protection: "Protection",
                states: {
                    protected: "Protected",
                    unprotected: "Unprotected"
                },
            },
            message: {
                successMultiDelete: "Registries successfully deleted"
            }
        },
        adminBucketsPage: {
            title: "Buckets",
            description: "Below here's a list of your buckets",
            createInstance: "Create a new bucket",
            addInstance: "Add new bucket",
            learnMore: "Learn more",
            emptyMessage: "There is no buckets right now.",
            createMessage: "Create your first bucket",
            table: {
                id: "ID",
                name: "Name",
                size: "Size",
                status: "Status",
                created: "Created",
                actions: "Actions"
            },
            message: {
                successMultiDelete: "Buckets successfully deleted"
            }
        },
        instancesPage: {
            title: "Instances",
            description: "Below here's a list of your instances. You can poweroff, reboot, stop or delete each instance.",
            createInstance: "Create a new instance",
            addInstance: "Add new instance",
            learnMore: "Learn more",
            emptyMessage: "There is no instances right now.",
            createMessage: "Create your first instance",
            table: {
                id: "ID",
                name: "Name",
                ip_address: "IP Address",
                size: "Size",
                status: "Status",
                created: "Created",
                actions: "Actions"
            },
            forceActive: {
                title: "Force the active status",
                message: "Do you want to force the active status of the instance",
                databaseOnly: "Only the status in the database changes: the server isn't checked. The instance is then considered as running.",
                button: "Force active"
            },
            message: {
                successMultiDelete: "Instances successfully deleted"
            }
        },
        k8sApplications: {
            explore: {
                title: "Deployed Applications",
                description: "Below here is a list of your kubernetes cluster's deployed application. You can deploy a complete application with custom resources with few clicks.",
                deployApplication: "Deploy an application",
                learnMore: "Learn more",
                emptyMessage: "There is no deployed applications to display right now",
                searchLabel: "Deployed Application name",
                searchPlaceholder: "Search for a deployed application by name",
                table: {
                    id: "ID",
                    name: "Name",
                    namespace: "Selected namespace",
                    description: "Description",
                    totalResources: "Total resources",
                    creationDate: "Creation date",
                    actions: "Actions",
                    noDescription: "No description found"
                },
                successDelete: "Deployed Application deleted successfully",
                successDeleteAll: "All selected deployed application deleted successfully",
                deleteDepApplication: "deployed application",
                delete: "Delete",
                edit: "Edit general info"
            },
            form: {
                backToExplore: "Back to exploring",
                title: "Deploy an application",
                generalInfo: "Enter general information about your application",
                nameLabel: "Name",
                namePlaceHolder: "Enter a name that describes this application",
                descriptionLabel: "Description",
                descriptionPlaceholder: "Enter description about this application",
                namespaceLabel: "Namespace",
                namespacePlaceHolder: "Enter a namespace for this application",
                autoGenerateNamespace: "Auto generate namespace",
                versionLabel: "Version",
                versionPlaceHolder: "Enter a version for this application",
                selectProject: "Select project",
                selectProjectSubtitle: "Choose a project that will be associated with this application",
                project: "Project",
                addNewProject: "Add new project",
                selectCluster: "Select cluster",
                selectClusterSubtitle: "Choose a cluster that will be associated with this application",
                cluster: "Cluster",
                selectEnvironement: "Select environment",
                selectEnvironementSubtitle: "Choose an environment",
                selectedProjectEnv: "The selected Project is used with this environment: ",
                selectedProjectEnvWarn: "If you want to change the environment, please select another project.",
                selectedEnvironment: {
                    title: "Selected environment",
                    subtitle: "General information about selected environment",
                    description: "Description : ",
                    charts: "Charts included : ",
                    createdAt: "Created at : ",
                },
                chartsYaml: {
                    title: "Chart YAML",
                    subtitle: "Metadata about the Helm chart",
                },
                valuesYaml: {
                    title: "Values YAML",
                    subtitle: "Configuration values for the Helm chart",
                },
                errors: {
                    couldntCreate: "Couldn't deploy the application, please check your inputs",
                }
            }
        },
        k8sEnvironments: {
            explore: {
                title: "Kubernetes Environments",
                description: "Below here is a list of your kubernetes Environments.",
                addEnvironement: "Add Kubernetes Environment",
                updateEnvironment: "Update Kubernetes Environment",
                learnMore: "Learn more",
                emptyMessage: "There is no kubernetes environments to display",
                searchPlaceholder: "Search for a kubernetes Environment by name",
                table: {
                    id: "ID",
                    name: "Name",
                    description: "Description",
                    createdBy: "Created By",
                    creationDate: "Creation date",
                    isPrivate: "Private",
                    actions: "Actions"
                },
                noDescription: "No description found",
                successDelete: "Kubernetes Environment deleted successfully",
                successDeleteAll: "All selected kubernetes Environments deleted successfully",
                delete: "Delete",
                errors: {
                    upload: "Couldn't upload the k8s environement"
                }
            },
            externalChartModal: {
                title: "Add External Chart",
                name: "Name",
                namePlaceholder: "Enter a name for this chart",
                version: "Version",
                versionPlaceholder: "Enter a version for this chart",
                repository: "Repository",
                repositoryPlaceholder: "Enter a repository for this chart",
            },
            form: {
                backToExplore: "Back to exploring",
                title: "Create Kubernetes environment",
                generalInfo: "Enter general information about your k8s environement",
                nameLabel: "Name",
                pathLabel: "Path",
                pathPlaceHolder: "Enter a path for this k8s environement",
                namePlaceHolder: "Enter a name that describes this k8s environement",
                descriptionLabel: "Description",
                descriptionPlaceholder: "Enter description about this k8s environement",
                logoUrlLabel: "Logo URL",
                logoUrlPlaceholder: "Enter logo URL for this k8s environement",
                isPrivate: "Do you want to keep it private ?",
                export: "Export",
                selectCharts: "Charts for your environment",
                createSuccess: "Kubernetes environment created successfully",
                updateSuccess: "Kubernetes environment updated successfully",
                externalChartAlreadyExist: "Chart with this name already exist",
                errors: {
                    couldntCreate: "Couldn't create the k8s environement, please check your inputs",
                    couldntUpdate: "Couldn't update the k8s environement, please check your inputs",
                    mustSelectChart: "Please select at least one chart"
                }
            }
        },
        dnsRecordsPage: {
            explore: {
                title: "DNS Records",
                description: "Below here is a list of your DNS records. You can create or delete DNS records directly from your cluster.",
                learnMore: "Learn more",
                addDnsRecord: "Add DNS Record",
                emptyMessage: "There is no DNS records to display right now",
                copyRecord: "Copy record url",
                searchPlaceholder: "Search for a DNS record by name",
                table: {
                    name: "Name",
                    zone: "Zone",
                    data: "data(target)",
                    ttl: "TTL",
                    type: "Type",
                    actions: "Actions",
                }
            },
            form: {
                backToExplore: "Back to DNS records",
                title: "Create a new DNS record",
                nameLabel: "Record name",
                namePlaceHolder: "Enter a name for this record e.g. example.com",
                typeLabel: "Record type",
                selectTypeSubtitle: "Select a type for this record",
                ttlLabel: "TTL",
                ttlPlaceHolder: "Enter a TTL for this record",
                targetLabel: "Target",
                targetPlaceHolder: "Enter the target (ipv4-ipv6 etc) for this record",
                selectZone: "Select a zone",
                zoneLabel: "Zone",
                selectZoneSubtitle: "Select a zone for this record",
                invalid: "This field is required or it's invalid",
            },
            message: {
                searchTip: "Tip: you can filter the DNS records by their type by writing ':' before the name of the type in the search bar",
                successDelete: "DNS record deleted successfully",
                successDeleteAll: "All selected DNS records deleted successfully",
                successCopyRecord: "Record url copied with success",
                creating: "Creation of the DNS record %(name)s in progress...",
                successCreate: "DNS record %(name)s created successfully",
                errorCreate: "The DNS record %(name)s couldn't be created",
                unknownCreate: "The state of the DNS record %(name)s is unknown: check the list of the records",
            }
        },
        kubernetesDashboardPages: {
            sidebar: {
                clusters: "Clusters",
                deployments: {
                    title: "Deployed Apps",
                },
                clusterOverview: {
                    title: "Cluster Overview",
                },
                serviceDiscovery: {
                    title: "Service Discovery",
                    services: "Services",
                    ingress: "Ingress",
                    horizontalPodAutoscaler: "HPod Autoscaler",
                },
                storage: {
                    title: "Storage",
                    persistentVolume: "Persistent Volume",
                    configMap: "Config Map",
                    secrets: "Secrets",
                },
                workloads: {
                    title: "Workloads",
                    deployments: "Deployments",
                },
            },
            common: {
                editYaml: "Edit YAML",
                updateYaml: "Update YAML",
                backToForm: "Back to Form",
                confirmDiscard: "By clicking confirm you will not be able recover any changes you have made to this yaml file",
                deletedResourceSuccess: "Deleted resource successfully",
                deletedAllResourcesSuccess: "Deleted all selected resources successfully",
                invalidForm: "Required data must be filled",
                form: {
                    remove: "Remove",
                    key: "Key",
                    keyHolder: "e.g. key",
                    value: "Value",
                    valueHolder: "e.g. value",
                    addSelector: "Selector",
                    label: "Label",
                    labels: "Labels",
                    annotation: "Annotation",
                    annotations: "Annotations",
                    name: "Name",
                    nameHolder: "Enter a unique name",
                    namespace: "Namespace",
                    namespaceHolder: "Select namespace",
                    description: "Description",
                    descriptionHolder: "Enter description about this resource",
                    metadata: "Metadata",
                },
                table: {
                    name: "Name",
                    namespace: "Namespace",
                    age: "Age",
                    actions: "Actions",
                }
            },
            k8sObjectMenuActions: {
                edit: "Edit",
                editYaml: "Edit YAML",
                download: "Download YAML",
                delete: "Delete",
            },
            clusterOverview: {
                title: "Cluster Dashboard",
                podsTitle: "Pods",
                totalNamespaces: "Namespaces",
                totalNodes: "Nodes",
                deploymentsTitle: "Deployments",
                kubernetesVersion: "Kubernetes Version",
                platform: "Platform",
                name: "Name",
                namespace: "Namespace",
                pods: {
                    title: "Cluster Pods",
                    placeholder: "Search for a pod by name",
                    ip: "IP",
                    status: "Status",
                    emptyMessage: "There is no pods to display right now",
                },
                deployments: {
                    title: "Cluster Deployments",
                    placeholder: "Search for a deployment by name",
                    ready: "Ready",
                    upToDate: "Up-to-date",
                    age: "Age",
                    emptyMessage: "There is no deployments to display right now",
                },
                cpu: "CPU",
                memory: "Memory",
                used: "Used",
                unknown: "Unknown"
            },
            deployedApplications: {
                explore: {
                    title: "Deployed Applications",
                    description: "Below here is a list of your kubernetes cluster's deployed application. You can deploy a complete application with custom resources with few clicks.",
                    deployApplication: "Deploy an application",
                    learnMore: "Learn more",
                    emptyMessage: "There is no deployed applications to display right now",
                    searchLabel: "Deployed Application name",
                    searchPlaceholder: "Search for a deployed application by name",
                    table: {
                        id: "ID",
                        name: "Name",
                        version: "Version",
                        namespace: "Namespace",
                        description: "Description",
                        totalResources: "Total resources",
                        creationDate: "Creation date",
                        actions: "Actions",
                        noDescription: "No description found"
                    },
                    successDelete: "Deployed Application deleted successfully",
                    successDeleteAll: "All selected deployed application deleted successfully",
                    deleteDepApplication: "deployed application",
                    delete: "Delete",
                },
                form: {
                    backToExplore: "Back to app deployments",
                    title: "Create a new app deployment",
                    objectsList: "Chose your objects",
                    valuesYamlFile: "Values for your deployment",

                    createSuccess: "Application deployed successfully",
                    updateSuccess: "Deployed application updated successfully",
                    errors: {
                        couldntCreate: "Couldn't deploy application, please check your inputs",
                    }
                },
                resources: {
                    update: "Update",
                    delete: "Delete",
                    namespace: "Namespace: ",
                    totalResources: "Total resources: ",
                    title: "Resources: ",
                    successDelete: "Resource successfully deleted"
                }
            },
            k8sAppOverview: {
                back: "Back to k8s apps",
                pods: "Pods",
                containers: "Containers",
                fields: {
                    title: "Kubernetes Application informations",
                    name: "Name",
                    namespace: "Namespace",
                    environment: "Environment",
                    project: "Project",
                },
                tableContainers: {
                    name: "Name",
                    image: "Image",
                    isStarted: "Is started",
                    restartCount: "Restart count",
                    state: "State",
                    port: "Port",
                },
                tablePods: {
                    name: "Name",
                    ip: "IP",
                    startTime: "Start time",
                    state: "State",
                },
                emptyContainerMessage: "There is no containers to display right now",
            },
            serviceDisovery: {
                services: {
                    explore: {
                        title: "Services",
                        description: "Below here is a list of your kubernetes cluster's services. You can directly create, update or delete services from your cluster.",
                        createServiceDescription: "Create a new Service",
                        learnMore: "Learn more",
                        emptyMessage: "There is no services to display right now",
                        searchLabel: "Service name",
                        searchPlaceholder: "Search for a service by name",
                        table: {
                            name: "Name",
                            namespace: "Namespace",
                            target: "Target",
                            selector: "Selector",
                            type: "Type",
                            age: "Age",
                            actions: "Actions",
                            pods: "Pods",
                        },
                        successDelete: "Service deleted successfully",
                    },
                    form: {
                        backToExplore: "Back to exploring services",
                        title: "Create Service",
                        serviceDescription: " Services allow you to define a logical set of Pods that can be accessed with a single IP address and port.",
                        updateTitle: "Update Service: ",

                        form: {
                            portName: "Port Name",
                            portNameHolder: "myport",
                            listPort: "Listening Port",
                            listPortHolder: "e.g. 8080",
                            protocol: "Protocol",
                            targetPort: "Target Port",
                            targetPortHolder: "e.g. 80",
                            remove: "Remove",
                            addPort: "Add Port",
                            ipAddresses: "IP Addresses",
                            ipAddressesHolder: "e.g. xxx.xxx.xxx.xxx",
                            externalIps: "External Ips",
                            externalIpsHolder: "e.g. xxx.xxx.xxx.xxx",
                            addExternalIp: "External Ip",
                            affinityDisabled: "Disabled",
                            affinityEnabled: "Enabled (ClientIP)",
                            sessionStickyTime: "Session Sticky Time",
                            sessionStickyTimeHolder: "e.g. 1000"
                        },
                        successCreate: "Service created successfully"
                    }
                },
                ingresses: {
                    explore: {
                        title: "Ingresses",
                        description: "Below here is a list of your kubernetes cluster's ingresses. You can directly create, update or delete ingresses from your cluster.",
                        createIngressDescription: "Create a new Ingress",
                        learnMore: "Learn more",
                        emptyMessage: "There is no ingresses right now.",
                        searchLabel: "Ingress name",
                        searchPlaceholder: "Search for a ingress by name",
                        table: {
                            name: "Name",
                            namespace: "Namespace",
                            ingressClassName: "Ingress Class Name",
                            host: "Host",
                            path: "Path",
                            target: "Target",
                            age: "Age",
                            actions: "Actions",
                        },
                        successDelete: "Ingress deleted successfully"
                    },
                    form: {
                        title: "Create Ingress",
                        updateTitle: "Update Ingress: ",
                        rules: "Rules",
                        defaultBackend: "Default Backend",
                        Certificates: "Certificates",
                        ingressClass: "Ingress Class",
                        requestHost: "Request Host",
                        requestHostHolder: "e.g. example.com",
                        path: "Path",
                        pathHolder: "e.g. /",
                        targetService: "Target Service",
                        targetServiceHolder: "Select a service",
                        port: "Port",
                        portHolder: "e.g. 80",
                        certificate: "Certificate",
                        certificateHolder: "Select a certificate",
                        host: "Host",
                        hostHolder: "e.g. example.com",
                        addPort: "Add Port",
                        remove: "Remove",
                        addRule: "Add Rule",
                        addHost: "Add Host",
                        addCertificate: "Add Certificate",
                        backToExplore: "Back to exploring ingresses",
                        successCreate: "Ingress created successfully"
                    }
                }
            },
            storage: {
                secrets: {
                    explore: {
                        title: "Secrets",
                        updateTitle: "Update Secret: ",
                        description: "Below here is a list of your kubernetes cluster's secrets. You can directly create, update or delete secrets from your cluster.",
                        createIngressDescription: "Create a new Secret",
                        learnMore: "Learn more",
                        emptyMessage: "There is no secrets right now.",
                        searchLabel: "Secret name",
                        searchPlaceholder: "Search for a secret by name",
                        successDelete: "Secret deleted successfully",
                        addNewSecret: "Create a new Secret",
                        table: {
                            name: "Name",
                            namespace: "Namespace",
                            type: "Type",
                        },
                    },
                    form: {
                        title: "Create Secret",
                        data: "Data",
                        key: "Key",
                        keyHolder: "e.g. key",
                        value: "Value",
                        valueHolder: "e.g. value",
                        backToExplore: "Back to exploring secrets",
                        addData: "Add",
                        updateTitle: "Update Secret: ",
                        successCreate: "Secret created successfully"
                    }
                },
                configMaps: {
                    explore: {
                        title: "ConfigMaps",
                        description: "Below here is a list of your kubernetes cluster's ConfigMaps. You can directly create, update or delete ConfigMap from your cluster.",
                        createServiceDescription: "Create a new ConfigMap",
                        learnMore: "Learn more",
                        emptyMessage: "There is no ConfigMaps right now.",
                        searchLabel: "ConfigMap name",
                        searchPlaceholder: "Search for a ConfigMap by name",
                        table: {
                            name: "Name",
                            namespace: "Namespace",
                            type: "Data type",
                            age: "Age",
                            actions: "Actions",
                        },
                        successDelete: "ConfigMap deleted successfully"
                    },
                    form: {
                        data: "Data",
                        binaryData: "Binary Data",
                        title: "Create ConfigMap",
                        backToExplore: "Back to exploring ConfigMaps",
                        addData: "Add",
                        updateTitle: "Update ConfigMap: ",
                        successCreate: "ConfigMap created successfully"
                    }
                }
            },
        },
        kubernetesMainPage: {
            title: "Kubernetes Clusters",
            description: "Below here's a list of your kubernetes clusters. You can poweroff, reboot, stop or delete each cluster.",
            importExisting: "Import existing cluster with kubeconfig",
            searchPlaceholder: "Search for a kubernetes cluster by name",
            learnMore: "Learn more",
            emptyMessage: "There is no clusters right now.",
            deleteSuccess: "Linked Cluster deleted successfully",
            multipleDeleteSuccess: "Linked Clusters deleted successfully",
            table: {
                id: "ID",
                name: "Nom",
                created: "Created",
                actions: "Actions",
                provider: "Provider",
                version: "Version",
                cpu: "CPU",
                memory: "Memory",
                pods: "Pods",
            },
            addKubeConfig: {
                message: {
                    successAdd: "Kubeconfig successfully added",
                    errorAdd: "Kubeconfig couldn't be added, please check your file"
                },
                inputs: {
                    file: "Select your kubeconfig file",
                    project: {
                        subtitle: "Choose your project that will be used to manage your clusters",
                    }
                }
            }
        },
        projectOverview: {
            back: "Back to projects",
            fields: {
                title: "Project informations",
                status: "Status",
                type: "Type",
                owner: "Owner",
                availabilityZone: "Availability Zone",
                activeInstances: "Active instances",
                numberPlaybooks: "Number of playbooks",
                numberDeployments: "Number of deployments",
                playbooks: "Playbooks",
                regenerateDeletedInstances: "Regenerate deleted instances",
                instances: {
                    title: "Instances",
                    hint: "This action will make you choose a deleted instance that was attached to this project before and recreate it.",
                    linkName: "Here"
                },
                link: {
                    title: "Link",
                    hint: "Open link"
                },
                localStorage: "Local Storage",
                deleteTitle: "Delete project",
                transferTitle: "Transfer project",
                warning: "Warning",
                emptyInstances: "No active instances are attached to this project.",
                emptyPlaybook: "No playbooks are attached to this project.",
                emptyDeployments: "No deployments are attached to this project.",
                deleteDescription: "This action will delete your Gitlab project and any changes you made on the project will be lost. Note that this is not reversible.",
                transferDescription: "Transfering the project will make it inaccessible in the future. Note that all the instances under this project will get transfered as well"
            },
            buttons: {
                open: "Open",
                delete: "Delete project",
                transfert: "Transfer",
                attachInstance: "Attach instance",
            },
            message: {
                successDelete: "Project successfully deleted",
                successMultiDelete: "Projects successfully deleted"
            }
        },
        projectsPage: {
            title: "Projects",
            description: "Below here's a list of your git projects which contains your instances ansible configuration or your k8s cluster charts deployment",
            createProject: "Create a new project",
            addProject: "Add new project",
            learnMore: "Learn more",
            emptyMessage: "There is no projects right now.",
            createMessage: "Create your first project",
            table: {
                id: "ID",
                name: "Name",
                numberOfInstances: "N instances",
                numberOfClusters: "N clusters",
                type: "Type",
                actions: "Actions",
                ownedBy: "Owned by",
            }
        },
        usersPage: {
            title: "Users",
            createUser: "Create a new user",
            addUser: "Add new user",
            enabledFeaturesDistribution: "Enabled features distribution",
            monthlyUserRegistrations: "Monthly user registrations",
            userRoleDistribution: "User role distribution",
            statistics: "Statistics",
            table: {
                id: "ID",
                email: "Email",
                adminAccess: "Admin access",
                confirmation: "Confirmation",
                block: "Blocked",
                created: "Created At",
                actions: "Actions"
            },
            message: {
                userIsNotConfirmedYet: "User is not confirmed yet",
                userIsAlreadyConfirmed: "User is already confirmed",
            }
        },
        environmentsPage: {
            title: "Environments",
            createEnvironment: "Create a new environment",
            addEnvironment: "Add new environment",
            importEnvironment: "Import an environment",
            duplicate: {
                action: "Duplicate",
                title: "Duplicate the environment %(name)s",
                name: "New environment name",
                path: "New environment path",
                submit: "Duplicate",
                success: "Environment %(name)s successfully created",
                errors: {
                    nameRequired: "The name is required",
                    pathRequired: "The path is required",
                    nameTaken: "An environment with this name already exists",
                    pathTaken: "An environment with this path already exists"
                }
            },
            table: {
                id: "ID",
                name: "Name",
                path: "Path",
                private: "Private",
                created: "Created At",
                actions: "Actions"
            }
        },
        userOverview: {
            back: "Back to users",
            fields: {
                id: "ID",
                email: "Email",
                createdAt: "Created at",
            },
            inputs: {
                email: "Email",
                newPassword: {
                    title: "New password",
                    placeholder: "Put a new password",
                },
                confirmPassword: {
                    title: "Confirm password",
                    placeholder: "Confirm your password"
                }
            },
            table: {
                name: "Name",
                size: "Size",
                status: "Status",
                created: "Created At"
            },
            info: {
                instances: {
                    title: "Number of instances",
                    unit: "Instances"
                },
                projects: {
                    title: "Number of projects",
                    unit: "Projects"
                }
            },
            buttons: {
                resetPassword: "Reset Password",
                reboot: "Reboot",
                delete: "Delete Instance"

            },
            message: {
                successDelete: "User successfully deleted",
                successUpdate: "User successfully updated"
            }
        },
        contactForm: {
            name: "Name",
            back: "Back to forms",
            addNew: "Add new form",
            formOverview: "Form overview",
            overview: {
                mainTitle: "Contact forms",
            },
            message: {
                fieldsRequired: "Missing some required fields",
                errorFetchingForms: "Couldn't fetch forms",
                created: "Form successfully created",
                updated: "Form successfully updated",
                deleted: "Form successfully deleted",
                errorUpdatingContactForm: "Couldn't update form",
                userRequired: "User is required",
                emptyMessage: "There is no form to display right now",
                createMessage: "Create your first form",
                creationError: "Couldn't create form",
                successCopyId: "Form id copied with success"
            },
            actions: {
               copyFormId: "Copy form id"
            },
            table: {
                name: "Name",
                mail_from: "Expeditor",
                mail_to: "Recipient",
                updatedAt: "Updated at",
                ownedBy: "Owned by"
            },
            inputs: {
                name: {
                    title: "Name",
                    placeholder: "Enter a name for this form"
                },
                mail_from: {
                    title: "Expeditor",
                    placeholder: "Enter an expeditor's email for this form"
                },
                mail_to: {
                    title: "Recipient",
                    placeholder: "Enter a recipient's email for this form"
                },
                copyright_name: {
                    title: "Copyright's name",
                    placeholder: "Enter the copyright's name"
                },
                logo_url: {
                    title: "Logo URL",
                    placeholder: "Enter the logo's URL"
                },
                trusted_ips: {
                    title: "Trusted IPs",
                    placeholder: "Put the trusted ips separated by ;"
                },
                owner: {
                    title: "Owner",
                    placeholder: "Select an owner for this form"
                },
                support_ticket: {
                    title: "Support ticket",
                    help: "Also open a support ticket (and its GitLab issue) for each request, besides the email"
                }
            }
        },
        monitor: {
            name: "Name",
            back: "Back to monitors",
            details: "Monitor details",
            is_active: "Is active",
            addNewMonitor: "Add new monitor",
            optionalSettings: "Optional settings",
            monitorOverview: "Monitor overview",
            overview: {
                mainTitle: "Monitors",
            },
            table: {
                name: "Name",
                family: "Family",
                type: "Type",
                url: "URL",
                status: "Status",
                updatedAt: "Updated at",
                actions: "Actions",
                method: "Method",
                timeout: "Timeout",
                ownedBy: "Owned by",
                responseTime: "Response time",
            },
            message: {
                successCopyId: "Monitor ID copied to clipboard",
                errorFetchMonitors: "Couldn't fetch monitors",
                successDelete: "Monitor successfully deleted",
                errorDelete: "Couldn't delete monitor",
                successDeleteMultiple: "Monitors successfully deleted",
                emptyMessage: "There is no monitors to display right now",
                createMessage: "Create your first monitor",
                unsavedChangesWarning: "You have unsaved changes, are you sure you want to leave?",
                errorLoading: "Couldn't load the monitor",
                successUpdate: "Monitor successfully updated",
                errorUpdate: "Couldn't update monitor",
                nameAndUrlRequired: "Name and URL are required",
                monitorCreated: "Monitor successfully created",
                errorCreatingMonitor: "Couldn't create monitor",
                errorFetchingMonitor: "Couldn't fetch monitor",
                monitorUpdated: "Monitor successfully updated",
                errorUpdatingMonitor: "Couldn't update monitor",
                userRequired: "User is required"
            },
            actions: {
                copyId: "Copy ID"
            },
            inputs: {
                name: {
                    title: "Name",
                    placeholder: "Enter a name for this monitor"
                },
                url: {
                    title: "URL",
                    placeholder: "Enter the URL for this monitor"
                },
                family: {
                    title: "Family",
                    placeholder: "Select a family for this monitor",
                    all: "All"
                },
                method: {
                    title: "Method",
                    placeholder: "Select a method for this monitor"
                },
                requestConfiguration: {
                    title: "Request configuration"
                },
                expectedHttpCode: {
                    title: "Expected HTTP code",
                    placeholder: "Enter the expected HTTP code for this monitor"
                },
                timeout: {
                    title: "Timeout (Seconds)",
                    placeholder: "Enter the timeout for this monitor"
                },
                description: {
                    title: "Description",
                    placeholder: "Enter a description for this monitor"
                },
                type: {
                    title: "Type",
                    placeholder: "Select a type for this monitor"
                },
                expectedContain: {
                    title: "Response body contains",
                    placeholder: "Enter an expected response body extract"
                },
                authentification: {
                    title: "Authentification"
                },
                username: {
                    title: "Username",
                    placeholder: "Enter the username for this monitor"
                },
                password: {
                    title: "Password",
                    placeholder: "Enter the password for this monitor"
                },
                headers: {
                    title: "Headers",
                    placeholder: "Enter the headers for this monitor",
                    noHeaders: "No headers",
                    addHeader: "Add header",
                    editHeader: "Edit header"
                },
                headerName: {
                    title: "Header name",
                    placeholder: "Enter the header name for this monitor"
                },
                headerValue: {
                    title: "Header value",
                    placeholder: "Enter the header value for this monitor"
                },
                owner: {
                    title: "Owner",
                    placeholder: "Select an owner for this monitor"
                },
                body: {
                    title: "Body",
                    placeholder: "Enter the body for the request"
                },
                checkTls: {
                    title: "Check TLS",
                    placeholder: "Check TLS"
                },
                logLevel: {
                    title: "Notify only for failures",
                    placeholder: "Select a log level for this monitor"
                }
            },
            buttons: {
                addHeader: "Add header"
            }
        },
        pageNotFound: {
            message: "Page not found",
            description: "The page you are looking for does not exist"
        }

    }
}

export const frenchLanguage = {
    error_codes: {
        "reset_link_invalid": "Ce lien de réinitialisation est invalide ou a expiré : demandez-en un nouveau",
        "confirmation_link_expired": "Ce lien de confirmation a expiré : demandez-en un nouveau ci-dessous",
        "ip_banned": "Votre adresse IP a été bannie",
        "ip_ban_admin": "Cette adresse IP est utilisée par un compte administrateur : elle ne peut pas être bannie",
        "ip_ban_self": "Vous ne pouvez pas bannir votre propre adresse IP",
        "invalid_ip": "Adresse IP invalide",
        "ip_not_found": "Cette adresse IP est inconnue",
        "invalid_date": "Date invalide",
        "400": "Requête invalide",
        "401": "L'accès à la ressource demandée nécessite une authentification",
        "403": "Il vous manque des permissions",
        "404": "Ressource introuvable",
        "409": "Ressource en conflit",
        "422": "Des champs obligatoires ne sont pas renseignés",
        "429": "Le quota a été dépassé",
        "500": "Erreur interne",
        "502": "API indisponible pour le moment",
        "instance_not_found": "Instance introuvable",
        "instance_updated": "Instance mise à jour avec succès",
        "instance_deleted": "Instance supprimée avec succès",
        "instance_type_not_exist": "Le type d'instance n'existe pas",
        "instance_type_not_available": "Ce type d'instance n'est pas disponible dans la zone de l'instance",
        "action_not_exist": "L'action n'existe pas",
        "instance_stopped": "Instance déjà arrêtée",
        "can_not_stop_instance_while_reboot": "Vous ne pouvez pas arrêter l'instance lors du redémarrage",
        "can_not_stop_instance_while_start": "Vous ne pouvez pas arrêter l'instance au démarrage",
        "instance_stopping": "Instance déjà en cours d'arrêt",
        "instance_running": "Instance déjà en cours d'exécution",
        "can_not_start_instance_while_reboot": "Vous ne pouvez pas démarrer l'instance lors du redémarrage",
        "instance_starting": "Instance déjà en cours de démarrage",
        "instance_not_starting": "L'instance n'est plus en cours de démarrage",
        "can_not_start_instance_while_stop": "Vous ne pouvez pas démarrer l'instance pendant l'arrêt",
        "can_not_reboot_instance_while_stop": "Vous ne pouvez pas redémarrer l'instance lorsqu'elle est arrêtée",
        "can_not_reboot_protected_instance": "Vous ne pouvez pas redémarrer une instance protégée",
        "instance_rebooting": "L'instance redémarre déjà",
        "can_not_reboot_instance_while_start": "Vous ne pouvez pas redémarrer l'instance au démarrage",
        "instance_active": "Instance déjà active",
        "can_not_delete_instance_while_running_or_stopped": "Vous ne pouvez pas supprimer l'instance tant qu'elle n'est pas en cours d'exécution ou arrêtée",
        "update_instance_status_failed": "Vous ne pouvez pas mettre à jour le statut de l'instance (probablement protégée du côté du fournisseur cloud)",
        "select_playbook": "Veuillez spécifier le playbook que vous souhaitez joindre",
        "playbook_not_found": "Playbook introuvable",
        "instance_exists": "Instance existe déjà",
        "instance_type_in_zone_not_found": "Type d'instance introuvable dans cette zone",
        "instance_in_region_not_found": "Type d'instance introuvable dans cette région",
        "can_not_create_ressources": "Vous n'avez pas accès pour provisionner des instances",
        "instance_running_with_playbook": "Instance déjà en cours d'exécution avec ce playbook",
        "project_not_found": "Projet introuvable",
        "project_already_exists_gitlab": "Le projet existe déjà dans gitlab",
        "scion_not_supported": "Cet hôte git ne prend pas en charge les dépôts scion : il faut un gitness",
        "scion_storage_not_supported": "Cet hôte git ne permet pas de choisir le stockage d'un nouveau dépôt scion : il faut gitness 1.10.2 ou plus récent",
        "scion_storage_without_scion": "Seul un dépôt scion a un stockage à choisir",
        "scion_storage_refused": "L'hôte git a refusé le stockage du dépôt : %(reason)s",
        "project_not_found_with_gitlab": "Projet introuvable dans gitlab",
        "creation_project_error_with_gitlab": "Erreur lors de la création du projet dans gitlab",
        "gitlab_token_expired": "Le token gitlab semble expiré",
        "runner_not_found": "Runner non trouvé",
        "project_deleted": "Projet supprimé avec succès",
        "project_hold_active_instances": "Le projet contient toujours des instances actives",
        "project_has_no_playbooks": "Le projet n'a pas de playbooks",
        "project_name_missing": "Le nom du projet est manquant",
        "invalid_yaml_value": "Valeur YAML invalide",
        "user_created": "Utilisateur créé avec succès (un email de confirmation a été envoyé)",
        "user_updated": "Utilisateur mis à jour avec succès",
        "user_deleted": "L'utilisateur a été supprimé avec succès",
        "user_confirmed": "Utilisateur confirmé avec succès",
        "user_not_found": "Utilisateur introuvable",
        "email_exist": "L'e-mail existe déjà",
        "success_confirmation_email": "L'e-mail de confirmation a été envoyé avec succès",
        "user_verified": "L'utilisateur a été vérifié avec succès",
        "reset_password_success": "L'e-mail de réinitialisation du mot de passe a été envoyé avec succès",
        "user_already_confirmed": "L'utilisateur a déjà été confirmé",
        "wrong_password": "Mot de passe incorret",
        "confirm_token_mandatory": "Le token de confirmation est obligatoire",
        "invalid_jwt_token": "Token jwt invalide",
        "technical_error": "Erreur inattendue",
        "invalid_numeric_id": "ID numérique invalide",
        "invalid_instance_id": "ID d'instance invalide",
        "invalid_ticket_id": "ID de ticket invalide",
        "bucket_not_found": "Bucket introuvable",
        "bucket_deleted": "Bucket supprimé avec succès",
        "2fa_method_not_found": "Méthode 2fa introuvable",
        "bucket_refreshed": "Bucket rafraichit avec succès",
        "provider_not_exist": "Le fournisseur n'existe pas",
        "unable_generate_consumption": "Impossible de générer la consommation",
        "environment_updated": "Environnement mis à jour avec succès",
        "environment_deleted": "Environnement supprimé avec succès",
        "environment_not_found": "Environnement introuvable",
        "environment_name_missing": "Le nom de l'environnement est manquant",
        "environment_path_missing": "Le chemin de l'environnement est manquant",
        "environment_roles_missing": "Le rôle principal ne fait pas partie des rôles sélectionnés",
        "environment_missing": "Environnement manquant",
        "registry_deleted": "Registry supprimée avec succès",
        "registry_updated": "Registry mise à jour avec succès",
        "registry_not_found": "Registry introuvable",
        "registry_not_ready": "Cette registry n'est pas encore prête",
        "bucket_not_ready": "Ce bucket n'est pas encore prêt",
        "no_dedicated_credentials": "Cette ressource a été créée sans compte dédié chez le fournisseur cloud (son propriétaire dans CWCloud n'est pas en cause) : une clef ouvrirait aussi les ressources des autres utilisateurs. Créez-en une nouvelle, qui aura ses clefs, puis copiez-y le contenu",
        "no_credentials_to_explore": "Il n'y a pas d'access key et de secret key pour lire le contenu",
        "credentials_refused": "Le fournisseur cloud a refusé les clefs : renouvelez-les",
        "object_not_found": "Ce fichier n'existe pas",
        "provide_object_path": "Veuillez indiquer le chemin d'un fichier",
        "invalid_cursor": "Page invalide",
        "registry_not_explorable": "Les registries de ce fournisseur ne peuvent pas être explorées",
        "image_not_found": "Cette image n'existe pas",
        "invalid_image_name": "Nom d'image invalide",
        "registry_credentials_to_renew": "Cette registry n'a pas d'identifiants pour docker : renouvelez ses credentials pour en avoir",
        "permission_denied": "Autorisation refusée",
        "auth_failed": "Échec de l'authentification",
        "account_not_confirmed": "Votre compte n'a pas encore été confirmé : ouvrez le lien de l'email de confirmation, ou demandez-en un nouveau",
        "blocked_account": "Votre compte a été bloqué",
        "missing_info_for_login": "Informations manquantes pour la connexion",
        "provide_bucket_name": "Veuillez fournir le nom du bucket",
        "provide_email": "Veuillez fournir un e-mail",
        "bucket_type_not_exist": "Le type de bucket n'existe pas",
        "region_not_exist": "La région n'existe pas",
        "stack_exists": "Le stack existe déjà",
        "provide_instance_name": "Veuillez fournir le nom de l'instance",
        "provide_project_id_or_name_or_url": "Veuillez fournir un identifiant, ou un nom , ou une url de projet",
        "provide_valid_root_dns_zone": "Veuillez fournir une zone DNS racine valide",
        "zone_not_exist": "La zone n'existe pas",
        "playbook_exists": "Le playbook existe déjà",
        "name_contains_invalid_characters": "Le nom contient des caractères invalides",
        "name_is_long": "Le nom est trop long",
        "provide_registry_name": "Veuillez fournir le nom de la registry",
        "registry_type_not_exist": "Le type de registry n'existe pas",
        "invalid_email": "Email invalide",
        "missing_info": "Informations manquantes",
        "invalid_code": "Code otp invalide",
        "verify_kubeconfig_file": "Veuillez vérifier le fichier kubeconfig",
        "can_not_connect_to_cluster": "Impossible de se connecter au cluster, verifier si le cluster est accessible",
        "no_premission_for_deployment": "Vous n'avez pas la permission de supprimer ce déploiement",
        "deployment_not_found": "Déploiement introuvable",
        "can_not_delete_deployment_from_cluster": "Impossible de supprimer le déploiement du cluster, mais il a été supprimé de la base de données",
        "api_key_not_found": "Clé API introuvable",
        "api_key_deleted": "Clé API supprimée avec succès",
        "can_not_selecte_environment_for_project": "Vous ne pouvez pas sélectionner un environnement différent pour ce projet",
        "incomplete_zip": "Votre code postal est incomplet",
        "invalid_expiry_year_past": "L'année d'expiration de votre carte est dans le passé",
        "incomplete_cvc": "Votre code de sécurité de votre carte est incomplet",
        "incomplete_number": "Votre numéro de carte est incomplet",
        "invalid_number": "Votre numéro de carte est invalide",
        "disabled_email_service": "Les emails sont désactivés",
        "not_emailapi": "L'utilisateur n'a pas l'api email activée",
        "not_k8sapi": "L'utilisateur n'a pas l'api k8s activée",
        "not_iotapi": "L'utilisateur n'a pas l'api iot activée",
        "not_correct_item": "L'item n'est pas correctement serialisé",
        "bad_date_aaaammdd": "Mauvais format de date (attendu : AAAA/MM/JJ ou AAAA-MM-JJ)",
        "not_valid_email": "L'adresse email n'est pas valide",
        "password_too_short": "Le mot de passe est trop court (au moins 8 caractères requis)",
        "password_no_number": "Le mot de passe doit contenir au moins un chiffre",
        "password_no_upper": "Le mot de passe doit contenir au moins une majuscule",
        "password_no_lower": "Le mot de passe doit contenir au moins une minuscule",
        "password_no_symbol": "Le mot de passe doit contenir au moins un caractère spécial",
        "instance_name_invalid": "Le nom de l'instance est invalid (ne peut contenir que des lettres non accentuées, chiffres et '-')",
        "user_id_or_email_mandatory": "Il faut obligatoirement préciser l'id de l'utilisateur ou son email",
        "file_not_found": "Fichier non trouvé",
        "bucket_settings_not_configured": "Paramètres du bucket non configurés",
        "bucket_upload_error": "Erreur lors de l'upload",
        "invalid_api_key": "Veuillez fournir un nom approprié pour la clé api",
        "faas_invalid_parameters": "Paramètres invalides",
        "faas_not_found_function": "La fonction n'existe pas",
        "faas_not_found_invocation": "L'invocation n'existe pas",
        "faas_not_found_trigger": "Le déclencheur n'existe pas",
        "faas_language_not_supported": "Langage non supporté",
        "faas_not_write_right": "Vous n'avez pas le droit d'exécuter cette fonction",
        "faas_not_exec_right": "Vous n'avez pas le droit de modifier cette fonction",
        "faas_not_admin": "Vous devez être administrateur pour lire ces ressources",
        "faas_not_granted": "Le module FaaS n'est pas activé pour vous",
        "faas_wrong_args_number": "Le nombre d'argument ne correspond pas pour cette fonction",
        "faas_not_same_args": "Les arguments sont différents dans la définition de la fonction",
        "faas_state_undefined": "L'état est obligatoire",
        "faas_state_not_known": "Etat inconnu",
        "faas_invalid_function_id": "L'id de la fonction est invalide",
        "faas_trigger_kind_not_supported": "Le type de trigger est invalide",
        "faas_function_not_found": "La fonction n'existe pas",
        "faas_function_protected": "Vous ne pouvez pas supprimer une fonction protégée",
        "cron_expr_invalid": "L'expression cron est invalide",
        "faas_function_name_missing": "Le nom de la fonction est obligatoire",
        "object_type_created": "Type d'objet créé avec succès",
        "object_type_updated": "Type d'objet mis à jour avec succès",
        "object_type_deleted": "Type d'objet supprimé avec succès",
        "object_type_not_found": "Type d'objet introuvable",
        "decoding_function_id_invalid": "L'id de la fonction de décodage est invalide",
        "decoding_function_id_not_found": "L'id de la fonction de décodage est introuvable",
        "trigger_id_invalid": "L'id du trigger est invalide",
        "trigger_not_found": "Le trigger est introuvable",
        "device_created": "Device créé avec succès",
        "decoding_function_key_should_be_named_data": "La clef de l'argument de la fonction de décodage doit être nommée 'data'",
        "decoding_function_has_more_than_one_argument": "La fonction de décodage a plus d'un argument",
        "decoding_function_data_argument_not_found": "L'argument 'data' n'a pas été trouvé dans la fonction de décodage",
        "support_ticket_updated_successfully": "Ticket de support mis à jour avec succès",
        "support_ticket_updated_failed": "Mise à jour du ticket de support échouée",
        "reply_not_found": "Réponse introuvable",
        "user_not_allowed_to_update_reply": "L'utilisateur n'est pas autorisé à mettre à jour la réponse",
        "support_ticket_reply_deleted_successfully": "Réponse au ticket de support supprimée avec succès",
        "support_ticket_reply_deleted_failed": "La suppression de la réponse au ticket de support a échoué",
        "can_not_delete_instance_protected": "Impossible de supprimer un instance protégée",
        "can_not_reboot_instance_protected": "Impossible de redémarrer un instance protégée",
        "gitlab_url_not_available": "L'url de gitlab n'est pas disponible",
        "not_daasapi": "L'utilisateur n'a pas l'api DaaS activée",
        "not_daasapi_nor_k8sapi": "L'utilisateur n'a pas l'api DaaS ni l'api k8s activée",
        "not_implemented": "Fonctionnalité non implémentée",
        "dns_job_not_found": "La création de cet enregistrement DNS est inconnue ou trop ancienne",
        "dns_record_already_exists": "Cet enregistrement DNS existe déjà",
        "dns_record_not_found": "Cet enregistrement DNS n'existe plus : rechargez la liste",
        "dns_record_type_not_supported": "Ce fournisseur ne prend pas en charge ce type d'enregistrement DNS",
        "dns_not_supported": "Ce fournisseur ne gère pas de zones DNS",
        "instance_not_supported": "Ce fournisseur ne prend pas en charge les instances",
        "bucket_not_supported": "Ce fournisseur ne prend pas en charge les buckets",
        "registry_not_supported": "Ce fournisseur ne prend pas en charge les registries",
        "unexpected_role_format": "Format des rôles inattendu",
        "unexpected_chart_format": "Format du chart inattendu",
        "can_not_get_helm_charts": "Impossible de récupérer les charts depuis le dépôt gitlab",
        "user_no_2fa_methods": "L'utilisateur n'a pas de méthode MFA/2FA",
        "kubeconfig_not_found": "Kubeconfig introuvable",
        "cluster_not_found": "Cluster introuvable",
        "clusters_not_found": "Clusters introuvables",
        "cluster_info_failed": "Récupération des informations du cluster échouée",
        "invalid_severity": "Sévérité non valide",
        "invalid_ticket_reply_id": "ID de réponse ou ticket non valide",
        "ticket_not_found": "Ticket introuvable",
        "gitlab_issue_unavailable": "L'issue GitLab de ce ticket n'a pas pu être lue ou créée, vérifiez le jeton d'accès GitLab",
        "gitlab_issues_disabled": "Les issues GitLab des tickets de support ne sont pas configurées",
        "ticket_deleted_successfully": "Ticket supprimé avec succès",
        "ticket_status_updated_successfully": "Statut du ticket mis à jour avec succès",
        "monitor_not_found": "Monitor introuvable",
        "max_monitors_reached": "Nombre maximum de monitors atteint",
        "monitor_check_failed": "Vérification du monitor échouée",
        "invalid_http_status_code": "Code HTTP invalide",
        "invalid_tcp_url_format": "Format d'URL TCP invalide",
        "not_faasapi": "L'utilisateur n'a pas l'api FaaS activée",
        "not_monitorapi": "L'utilisateur n'a pas l'api Monitor activée",
        "storage_kv_conflict": "Conflit de stockage clé-valeur",
        "storage_kv_not_found": "Stockage clé-valeur introuvable",
        "not_storageapi": "L'utilisateur n'a pas l'api de stockage activée",
        "storage_kv_error": "Erreur de stockage clé-valeur",
        "storage_kv_delete_error": "Erreur de suppression de stockage clé-valeur",
        "contact_form_not_found": "Formulaire de contact non trouvé",
        "gibberish": "Mail détecté comme spam: ressemble à du texte aléatoire",
        "low_confidence_lang": "Mail détecté comme spam: basse confiance dans la langue détectée",
        "lang_not_allowed": "Mail détecté comme spam: langue interdite",
        "message_too_short": "Mail détecté comme spam: message trop court",
        "cf_rate_limiting": "Vous avez déjà envoyé un email, ré-essayez plus tard..."
    },
    common: {
        ok: "OK",
        payload: {
            copy: "Copier le contenu",
            copied: "Contenu copié",
        },
        button: {
            preview: "Aperçu",
            create: "Créer",
            import: "Importer",
            add: "Ajouter",
            delete: "Supprimer",
            update: "Modifier",
            save: "Enregistrer",
            unsave: "Annuler",
            search: "Rechercher",
            generate: "Générer",
            edition: "Edition",
            edit: "Editer",
            return: "Retour",
            send: "Envoyer",
            download: "Télécharger",
            upload: "Uploader",
            showOptions: "Afficher les options",
            advancedConfigurations: "Configurations avancées",
            copy: "Copier",
            reboot: "Redémarrer",
            delete2Fa: "Désactiver MFA/2FA",
            activate2Fa: "Activer MFA/2FA",
            verifyCode: "Vérifier le code",
            deleteU2f: "Supprimer la clef usb 2FA",
            activateU2f: "Ajouter une clef usb 2FA",
            run: "Exécuter",
            goFullScreen: "Plein écran",
            goBack: "Retour",
            browseFiles: "Parcourir",
            cancel: "Annuler",
            attachFile: "Joindre un fichier",
            seeOnGitlab: "Voir sur Gitlab",
        },
        state: {
            copied: "Copié",
            uploaded: "Uploadé",
            edited: "Edité",
            inProgress: "En cours...",
        },
        fields: {
            userEmail: "Email de l'utilisateur",
        },
        word: {
            or: "Ou",
            key: "Clef",
            value: "Valeur",
            enter: "Entrez",
            file: "fichier",
            webUi: "Interface web",
        },
        message: {
            copyMessage: "Copier le message",
            messageCopied: "Message copié dans le presse-papiers",
            thisFieldIsRequired: "Ce champ est obligatoire",
            invalidEmail: "Email invalide",
            pleaseEnterAnEmail: "Veuillez entrer un email",
            copied: "Copié",
            warning: "Attention",
            errorFetchingUsers: "Erreur lors de la récupération des utilisateurs",
        },
        table: {
            emptyRowsMessage: "Pas de données disponibles"
        },
        service: {
            serviceNotAvailable: "Service non disponible dans la région"
        },
        confirm: "Confirmer",
        admin: {
            renewCredentials: "Renouveler"
        }
    },
    navbar: {
        provider: "Fournisseur",
        region: "Région",
        switchMode: "Changer de mode",
        logout: "Se déconnecter",
        language: "Langue",
        settings: "Paramètres",
        credentials: "Sécurité",
        support: "Support"
    },
    searchModal: {
        searchButton: "Rechercher ou aller à ...",
        typeToSearch: "Tapez pour rechercher (↑↓ pour naviguer, Enter pour sélectionner)...",
        noResultsFound: "Aucun résultat trouvé",
        startTypingToSearch: "Commencez à taper pour rechercher..."
    },
    iam: {
        apikey: {
            generate: "Générer une clef",
            downloadConfigFile: "Télécharger le fichier de configuration",
            title: "Clefs d'API",
            search: "Rechercher",
            searchPlaceholder: "Rechercher une clef d'API par nom",
            generated: "Clef générée",
            warning: {
                part1: "ATTENTION. La clef ne sera affichée qu'une seule fois.",
                part2: "Soyez sûr de l'avoir sauvegardée."
            },
            message: {
                successDownloadConfigFile: "Fichier de configuration téléchargé avec succès",
                copyValue: "Copier la valeur de la clé API",
                valueCopied: "Valeur de la clé API copiée dans le presse-papiers"
            }
        },
        access: {
            generate: "Générer un accès",
            title: "Accès",
            email: "Email",
            objectType: "Type d'objet"
        }
    },
    password: {
        reset: {
            notsame: "Les mot de passe sont incompatibles",
            input: "Tapez votre mot de passe",
            confirm: "Confirmez votre mot de passe",
            backToLoginQuestion: "Voulez-vous retourner à la page de connexion ?",
            successMessage: "Mot de passe réinitialisé avec succès",
            errorMessage: "Erreur lors de la réinitialisation du mot de passe",
        },
        forgotten: {
            successMessage: "Un lien de ré-initialisation de mot de passe a été envoyé par email",
            notfound: "Aucun compte associé avec cet email",
            inputEmail: "Tapez votre email"
        },
    },
    confirm: {
        title: "Confirmez votre compte",
        description: "Saisissez votre email pour recevoir un nouveau lien de confirmation.",
        messageSent: "L'email de confirmation a été envoyé avec succès",
        inputEmail: "Tapez votre email",
        successMessage: "Utilisateur confirmé avec succès",
        successConfirmDeviceMessage: "Device confirmé avec succès",
    },
    cookies: {
        why: "Ce site web utilise des cookies pour assurer la meilleure expérience utilisateur possible.",
        learnMore: "En savoir plus",
        understand: "Je comprends"
    },
    intro: {
        presentation: "Ceci est la console web de CWCloud",
        heroTitle: "Déployez, exploitez et observez votre cloud, au même endroit",
        wiki: {
            part1: "Plus de détails sur notre",
            part2: "documentation"
        },
    },
    login: {
        title: "Se connecter",
        instruction: "Entrez votre email et mot de passe",
        email: "Email",
        password: "Mot de passe",
        button: "Se connecter",
        contact: "Contact",
        question: "Vous n'avez pas de compte ?",
        signup: "Inscription",
        forgottenpassword: "Mot de passe oublié",
        goBackToLogin: "Retour à la connexion",
        error: {
            accountNotActivated: "Votre compte n'est pas encore confirmé : ouvrez le lien de l'email de confirmation que nous vous avons envoyé."
        }
    },
    setup2fa: {
        title: "Configurer l'authentification 2FA/MFA",
        scan: "Scanner le QR code",
        verificationCode: "Code de vérification",
        success: "Authentification à deux facteurs activée",
        key: "Clef",
        account: "Compte",
        cantScan: "Vous ne pouvez pas scanner le code?",
        addManualDescription: "Pour ajouter l'entrée manuellement, fournissez les détails suivants à l'application sur votre téléphone.",
        verificationCodePlacehold: "Tapez le code de vérification à 6 chiffres",
        instruction: {
            part1: "Suivez",
            part2: "Cette procédure",
            part3: "Pour que vous puissez activer votre MFA"
        },
        error: "Mot de passe incorrect, veuillez réessayer.",
        usbPress: "Branchez votre device USB et appuyez sur le bouton",
        withapp: "Utiliser une app 2FA"
    },
    multiFactorAuth: {
        title: "Authentification multifacteur",
        description: "Entrez le code de l'application à deux facteurs sur votre appareil mobile. Si vous avez perdu votre appareil, vous pouvez saisir l'un de vos codes de récupération.",
        verificationCode: "Code de vérification",
        verificationCodePlacehold: "Tapez le code de vérification à 6 chiffres",
        error: "Code incorrect, veuillez réessayer.",
        unauthorized: "Vous n'êtes pas connectés, veuillez vous authentifier à nouveau",
    },
    signup: {
        title: "S'inscrire",
        instruction: {
            part1: "Suivez",
            part2: "Cette procédure",
            part3: "Pour que nous puissions prendre en compte votre inscription."
        },
        email: "Email *",
        acceptTerms: "Accepter les",
        terms: "Conditions d'utilisations",
        company: "Nom de l'entreprise",
        registrationNumber: "Matricule",
        address: "Adresse",
        contactInformations: "Informations de contact",
        password: "Mot de passe *",
        passwordConfirmation: "Confirmez votre mot de passe *",
        button: "S'inscrire",
        question: "Vous avez déjà un compte ?",
        login: "Se connecter",
        error: {
            passwordsNotMatch: "Les mots de passe ne correspondent pas",
            passwordsNotFound: "Veuillez renseigner et confirmer votre mot de passe",
            emailNotFound: "Veuillez renseigner votre e-mail",
            acceptTerms: "Vous devez accepter les conditions d'utilisations pour poursuivre l'inscription"
        }
    },
    webCli: {
        title: "Web cli",
        welcome: "cwc s'exécute dans ce terminal avec votre compte. Tapez \"cwc --help\" pour voir ses commandes, ou \"help\".",
        help: "cwc <commande>  lance une commande de cwc, avec votre compte\nclear           efface l'écran (ou Ctrl+L)\nhelp            affiche cette aide\nexit            ferme le terminal\n\n↑ et ↓ parcourent l'historique, Ctrl+C arrête la commande en cours.\nLa clé d'API temporaire de cwc est supprimée à la fermeture du terminal.",
        notFound: "%(command)s : commande introuvable. Seules cwc, clear, help et exit sont disponibles ici.",
        operator: "Les tubes, redirections et autres opérateurs d'un shell ne sont pas disponibles ici. Mettez l'argument entre guillemets si c'est un texte.",
        quote: "Un guillemet n'est pas fermé.",
        loading: "Chargement de cwc...",
        running: "En cours",
        ready: "Prêt",
        missing: "cwc n'est pas disponible sur cette console.",
        loadFailed: "cwc n'a pas pu démarrer : %(reason)s",
        downloaded: "%(name)s : téléchargé par le navigateur",
        output: "Sortie du terminal",
        input: "Commande",
        stop: "Arrêter la commande",
        clear: "Effacer l'écran",
        close: "Fermer",
    },
    sidebar: {
        administration: "Administration",
        webCli: "Web cli",
        showPanel: "Afficher le panneau",
        hidePanel: "Masquer le panneau",
        dashboard: "Tableau de bord",
        projects: "Projets",
        instances: "Instances",
        k8sApplications: "Applications k8s",
        buckets: "Buckets",
        registries: "OCI registries",
        manageEmails: {
            title: "Emails",
            send: "Envoyer des emails",
            contactForm: {
                all: "Formulaires de contacts",
                add: "Ajouter un formulaire"
            }
        },
        functions: {
            title: "Serverless",
            overview: "Aperçu",
            add: "Ajouter nouvelle fonction",
        },
        invocations: {
            overview: "Invocations"
        },
        triggers: {
            overview: "Déclencheurs"
        },
        manageUsers: {
            title: "Utilisateurs",
            overview: "Aperçu",
            add: "Ajouter"
        },
        manageEnvironments: {
            title: "Environnements",
            overview: "Aperçu",
            add: "Ajouter"
        },
        manageSupport: {
            title: "Gérer les tickets",
        },
        manageInstances: {
            title: "Gérer les instances",
            overview: "Aperçu",
            add: "Ajouter"
        },
        manageDnsRecords: {
            title: "Gestion DNS",
            overview: "Aperçu",
            add: "Ajouter"
        },
        manageFunctions: {
            title: "Serverless",
        },
        manageProjects: {
            title: "Gérer les projets",
            overview: "Aperçu",
            add: "Ajouter"
        },
        manageSecurity: {
            title: "Sécurité",
            ips: "Adresses IP",
            audit: "Piste d'audit"
        },
        manageApiKeys: {
            title: "Clefs d'API",
            overview: "Aperçu",
            add: "Ajouter"
        },
        manageBuckets: {
            title: "Gérer les buckets",
            overview: "Aperçu",
            add: "Ajouter"
        },
        manageRegistries: {
            title: "Gérer les registries",
            overview: "Aperçu",
            add: "Ajouter"
        },
        kubernetes: {
            title: "Kubernetes",
            clusters: "Clusters",
            environments: "Environnements"
        },
        iot: {
            title: "IoT",
            overview: "Aperçu",
            devices: "Devices",
            addObjectType: "Ajouter un type d'objet",
            addDevice: "Ajouter un device",
            addData: "Ajouter des données",
        },
        observability: {
            title: "Observabilité",
            monitors: "Moniteurs",
            addMonitor: "Ajouter un moniteur",
        },
        kvStorage: {
            title: "Stockage clé-valeur",
            overview: "Aperçu",
            create: "Créer une nouvelle KV"
        },
        manageCwai: {
            title: "CWAI Analytics",
        }
    },
    dashboard: {
        settings: {
            userInformations: "Informations utilisateur",
            passwordManagement: "Gestion des mots de passe",
            input: {
                email: "E-mail",
                address: "Adresse",
                companyName: "Nom de l'entreprise",
                registrationNumber: "Numéro d'enregistrement",
                contactInformations: "Coordonnées",
                oldPassword: "Ancien mot de passe",
                newPassword: "Nouveau mot de passe",
                confirmPassword: "Confirmer le mot de passe",
            },
            security: "Sécurité",
            messages: {
                successDelete2Fa: "L'authentification 2Factor a été supprimée avec succès",
            }
        },
        modal: {
            powerModal: {
                title: "%(status)s instance",
                message: "Êtes-vous sûr de vouloir %(status)s votre instance",
                button: "%(status)s"
            },
            rebootModal: {
                title: "Redémarrer votre instance",
                message: "Êtes-vous sûr de vouloir redémarrer votre instance",
                button: "Redémarrer"
            },
            protectionModal: {
                title: "Protection de l'instance",
                protectMessage: "Êtes-vous sûr de vouloir protéger votre instance",
                unprotectMessage: "Êtes-vous sûr de vouloir déprotéger votre instance",
                buttons: {
                    protect: "Protéger",
                    unprotect: "Déprotéger"
                }
            },
            delete: {
                resource: "Êtes-vous sûr de vouloir supprimer votre",
                all: "Êtes-vous sûr de vouloir supprimer toutes les ressources sélectionnées ?"
            }
        },
        table: {
            id: "Id",
            createdAt: "Créé(e) le",
            updatedAt: "Modifié(e) le",
            actions: "Actions",
            filter: "Filtrer",
            run: "Lancer",
            schedule: "Programmer",
            function: "Fonction",
            objectType: "Type d'objet",
            device: "Device",
            args: "Arguments",
            owner: "Propriétaire",
            state: "Etat",
            visibility: "Visibilité",
            public: "Public",
            private: "Privé",
            active: "Actif",
            inactive: "Inactif",
        },
        userDashboard: {
            resourceOverview: {
                title: "Aperçu des ressources",
                projects: "Projets",
                instances: "Instances",
                buckets: "Buckets",
                registries: "Registries",
                k8sApplications: "Applications k8",
                functions: "fonctions serverless",
                noFlagsActivated: "Demandez à l'assistance d'activer au moins l'une des fonctionnalités suivantes : DaaS, K8S ou FaaS"
            },
            availableEnvironments: {
                title: "Environnements disponibles",
                noEnvironments: "Aucun environnement disponible",
                searchPlaceholder: "Rechercher un environnement par nom",
                seeMore: "Voir plus",
                vmSubtitle: "Environnements VM",
                k8sSubtitle: "Environnements Kubernetes",
                vm: "VM",
                k8s: "K8S"
            },
            consumptions: {
                title: "Consommation",
                currentConsumptions: "Consommation mois en cours",
                unpayedConsumptions: "Consommations non payées"
            }
        },
        addEnvironement: {
            mainTitle: "Créer un nouvel environnement",
            back: "Retour aux environnements",
            argsTitle: "Arguments",
            argsDescription: "Ajoutez vos arguments personnalisés",
            inputs: {
                template: {
                    title: "Template de l'environnement",
                    readme: "Documentation",
                },
                documentation: {
                    title: "Documentation"
                },
                name: {
                    title: "Nom",
                    placeholder: "Mettre le nom de l'environnement"
                },
                path: {
                    title: "Chemin",
                    placeholder: "Mettre le chemin de l'environnement"
                },
                subdomains: {
                    title: "Sous domaines",
                    placeholder: "Mettre un sous domaine",
                    addModalTitle: "Ajouter un sous domaine",
                    editModalTitle: "Editer un sous domaine",
                    noSubdomains: "Il n'y a pas encore de sous-domaines."
                },
                mainRole: {
                    title: "Rôle principal",
                    placeholder: "Choisir le rôle principal de l'environnement"
                },
                description: {
                    title: "Description",
                    placeholder: "Mettre la description de l'environnement"
                },
                logo_url: {
                    title: "Logo URL",
                    placeholder: "Mettre le logo de l'environnement"
                },
                privacy: {
                    title: "Voulez-vous le garder privé?"
                },
                roles: {
                    title: "Sélectionnez votre liste de rôles"
                }
            },
            message: {
                successAdd: "Environnement créé avec succès"
            }
        },
        trigger: {
            title: {
                main: "Déclencheurs de fonctions",
                single: "Déclencheur de fonction",
            },
            allTriggers: "Tous les triggers",
            truncate: "Supprimer tous les triggers",
            message: {
                successCreation: "Trigger crée avec succès",
                successDelete: "Trigger supprimé avec succès",
                successMultiDelete: "Triggers supprimés avec succès",
                successTruncate: "Triggers supprimées avec succès",
                successCopyTriggerId: "L'identifiant du déclencheur est copié avec succès",
                invalidExecutionTime: "Le temps d'exécution est invalide",
                executionTimeInThePast: "Le temps d'exécution est dans le passé",
                emptyMessage: "Aucun trigger disponible"
            },
            inputs: {
                triggerKind: {
                    title: "Type de trigger"
                },
                name: {
                    title: "Nom",
                    placeholder: "Mettre le nom du trigger"
                },
                cronExpr: {
                    title: "Cron expr",
                    placeholder: "Mettre l'expression crontab"
                },
                executionTime: {
                    title: "Temps d'exécution"
                }
            },
            table: {
                name: "Nom",
                kind: "Type",
                cronExpr: "Cron expr"
            },
            cronExpr: {
                everyMinute: "Chaque minute",
                everyHour: "Chaque heure",
                everyDay: "Chaque jour",
                everyWeek: "Chaque semaine",
                everyMonth: "Chaque mois"
            },
            actions: {
                copyTriggerId: "Copier l'id du trigger"
            }
        },
        invocation: {
            title: {
                main: "Invocations de fonctions",
                single: "Invocation de fonction"
            },
            allInvocations: "Toutes les invocations",
            truncate: "Supprimer toutes les invocations",
            message: {
                successDelete: "Invocation supprimée avec succès",
                successTruncate: "Invocations supprimées avec succès",
                successInvoked: "Fonction invoquée avec succès",
                noInvocations: "Pas encore d'invocations",
                errorInvoked: "Erreur lors de l'invocation de la fonction",
                inProgress: "En cours",
            },
            table: {
                state: "Etat",
                result: "Résultat",
                invoker: "Invocateur",
                time: "Temps de l'invocation"
            },
            args: {
                placeholder: "Mettre la valeur de l'argument ici"
            },
            actions: {
                rerunInvocation: "Relancer l'invocation"
            }
        },
        function: {
            title: {
                main: "Fonctions serverless",
                add: "Créer une fonction",
                overview: "Modifier une fonction"
            },
            add: "Ajouter une fonction",
            call: "Appeler une fonction",
            import: "Importer une fonction",
            back: "Retour aux fonctions",
            state: {
                lowCode: {
                    title: "Low Code"
                }
            },
            is_public: "Endpoint publique",
            is_protected: "Fonction protégée",
            is_unprotected: "Fonction non protégée",
            by: "par",
            inputs: {
                name: {
                    title: "Nom",
                    placeholder: "Mettre le nom de la fonction"
                },
                owner: {
                    title: "Propriétaire de la fonction (facultatif)",
                    placeholder: "Sélectionnez l'utilisateur auquel vous souhaitez attribuer la fonction"
                },
                language: {
                    title: "Langage"
                },
                code: {
                    title: "Code"
                },
                blockly: {
                    title: "Blockly"
                },
                args: {
                    title: "Arguments",
                    addModalTitle: "Ajouter un argument",
                    editModalTitle: "Editer un argument",
                    name: "Nom de l'argument",
                    placeholder: "Mettre le nom de l'argument",
                    noArgs: "Il n'y a pas encore d'arguments."
                },
                env_vars: {
                    title: "Variables d'environnement",
                    addModalTitle: "Ajouter une variable d'environnement",
                    editModalTitle: "Editer les variables d'environnement",
                    envVarName: "Nom de la variable",
                    envVarValue: "Valeur de la variable",
                    noEnvVars: "Il n'y a pas encore de variables"
                },
                callbacks: {
                    title: "Callbacks",
                    addModalTitle: "Ajouter un callback",
                    editModalTitle: "Editer un callback",
                    callbackType: "Type",
                    callbackEndpoint: "Endpoint du callback",
                    callbackPort: "Port du callback",
                    callbackHeader: "Header du callback",
                    callbackClientId: "L'id du client",
                    callbackUserData: "Données utilisateur",
                    callbackUsername: "Nom d'utilisateur",
                    callbackPassword: "Mot de passe",
                    callbackSubscription: "Souscription",
                    callbackTopic: "Topic",
                    callbackQos: "QoS",
                    certificatesRequiredQuestion: "Certificats requis ?",
                    callbackIotHubCertificate: "Certificat iot hub",
                    callbackDeviceCertificate: "Certificat du device",
                    callbackDeviceKeyCertificate: "Clé du certificat du device",
                    noCallbacks: "Il n'y a pas encore de callbacks"
                },
                regexp: {
                    title: "Regexp validation",
                    placeholder: "Mettre l'expression régulière de validation"
                },
                callFunction: {
                    title: "Appeler une fonction",
                    placeholder: "Selectionner la fonction à appeler"
                }
            },
            message: {
                successAdd: "Fonction créée avec succès",
                successUpdate: "Fonction mise à jour avec succès",
                successDelete: "Fonction supprimée avec succès",
                successMultiDelete: "Fonctions supprimées avec succès",
                successExport: "Fonction exportée avec succès",
                successImport: "Fonction importée avec succès",
                errorImport: "Erreur lors de l'import de la fonction",
                successCopyId: "Id de la fonction copié avec succès",
                successCopyIp: "Adresse IP copiée avec",
                emptyMessage: "Aucune fonction disponible",
                createMessage: "Créer une fonction",
                blocklyWarning: "Attention ! Une fois que vous aurez cliqué ci-dessous, vous remplacerez votre code par le code généré par blockly.",
                searchbartip: "Astuce : vous pouvez filtrer les fonctions par leur langage de programmation en écrivant ':' devant le nom de la langue dans la barre de recherche",
                unsavedChangesWarning: "Attention ! Vous avez des modifications non sauvegardées. Si vous continuez, vous perdrez ces modifications.",
                blocklyBreakingChanges: "Blockly workspace ne peut pas lire les blocs personnalisés fournis",
                blocklyInitError: "Une erreur s'est produite lors de l'initialisation de workspace blockly",
                successProtect: "Function protected successfully",
                successUnprotect: "Function unprotected successfully",
                errorToggleProtection: "An error occured while toggling the callback protection"
            },
            actions: {
                copyFunctionId: "Copier l'id de la fonction",
                protect: "Protéger la fonction",
                unprotect: "Déprotéger la fonction"
            },
            table: {
                name: "Nom",
                language: "Langage"
            }
        },
        kv: {
            overview: {
                mainTitle: "Stockage Clé-Valeur",
                addKV: "Ajouter une nouvelle KV",
                emptyMessage: "Aucune KV trouvée",
                createMessage: "Créer une nouvelle KV"
            },
            addKV: {
                mainTitle: "Créer un nouveau stockage Clé-Valeur",
                back: "Retour au stockage KV",
                inputs: {
                    key: {
                        title: "Clé",
                        placeholder: "Entrez un nom de clé",
                        subtitle: "Entrez un identifiant unique pour votre paire clé-valeur"
                    },
                    payload: {
                        title: "Contenu",
                        placeholder: "{\"cle\": \"valeur\"}",
                        subtitle: "Entrez votre contenu JSON"
                    },
                    ttl: {
                        title: "Durée de vie (Optionnel)",
                        placeholder: "Entrez la durée de vie en heures",
                        subtitle: "Spécifiez combien de temps la clé-valeur doit être stockée (en heures). Laissez vide pour un stockage permanent."
                    }
                }
            },
            editKV: {
                mainTitle: "Modifier le stockage Clé-Valeur",
                back: "Retour au stockage KV",
                inputs: {
                    key: {
                        title: "Clé",
                        placeholder: "Entrez un nom de clé",
                        subtitle: "Entrez un identifiant unique pour votre paire clé-valeur"
                    },
                    payload: {
                        title: "Contenu",
                        placeholder: "{\"cle\": \"valeur\"}",
                        subtitle: "Entrez votre contenu JSON"
                    },
                    ttl: {
                        title: "Durée de vie (Optionnel)",
                        placeholder: "Entrez la durée de vie en heures",
                        subtitle: "Spécifiez combien de temps la clé-valeur doit être stockée (en heures). Laissez vide pour un stockage permanent."
                    }
                }
            },
            table: {
                id: "Id",
                key: "Clé",
                payload: "Contenu",
                source: "Source",
                ownedBy: "Propriétaire",
                ttl: "TTL (heures)",
                createdAt: "Créé le",
                updatedAt: "Mis à jour le"
            },
            inputs: {
                source: {
                    title: "Source",
                    all: "Tous"
                }
            },
            name: "entrée KV",
            message: {
                errorFetchEntries: "Erreur lors de la récupération des entrées KV",
                successDelete: "Entrée KV supprimée avec succès",
                errorDelete: "Erreur lors de la suppression de l'entrée KV",
                successDeleteMultiple: "Entrées KV sélectionnées supprimées avec succès",
                emptyMessage: "Aucune entrée KV disponible",
                createMessage: "Créer une entrée KV",
                successAdd: "KV créée avec succès",
                errorAdd: "Erreur lors de la création de la KV",
                invalidJson: "Format JSON invalide",
                successUpdate: "KV mise à jour avec succès",
            }
        },
        cwai: {
            mainTitle: "CwAI Chat",
            model: {
                title: "Modèle",
                placeholder: "Entrez le modèle"
            },
            prompt: {
                title: "Votre prompt",
                placeholder: "Entrez votre prompt"
            },
            send: "Envoyer",
            answer: "Réponse Cwai",
            regenerate: "Regénérer la réponse",
            helpText: "Comment puis-je vous aider aujourd'hui ?",
            conversationHistory: "Historique de la conversation",
            newConversation: "Nouvelle conversation",
            noConversations: "Il n'y a pas encore de conversation",
            emptyConversation: {
                title: "Cette conversation est maintenant vide",
                message: "Redemarrez la conversation par un nouveau prompt",
            },
            searchConversations: "Rechercher une conversation par titre...",
            searchResults: "Résultats de la recherche",
            noSearchResults: "Aucun résultat de recherche",
            messages: {
                conversationDeletedSuccess: "Conversation supprimée avec succès",
                conversationRenamedSuccess: "Conversation renommée avec succès",
                promptDeletedSuccess: "Prompt supprimé avec succès",
            },
            actions: {
                regenerateResponse: "Regénérer la réponse",
                editPrompt: "Editer le prompt",
                deletePrompt: "Supprimer le prompt",
            },
            features: {
                title: "Fonctionnalités",
                featureAskQuestion: {
                    title: "Poser une question",
                    description: "Obtenez des réponses instantanées à vos questions"
                },
                featureDraftContent: {
                    title: "Brouillon de contenu",
                    description: "Générer du texte à des fins diverses"
                },
                featureGetIdeas: {
                    title: "Obtenir des idées",
                    description: "Réfléchir à des solutions aux problèmes"
                },
                featureSwitchModels: {
                    title: "Changer de modèle",
                    description: "Toggle between multiple AI models"
                }
            },
            promptTime: {
                today: "Aujourd'hui",
                yesterday: "Hier",
                lastWeek: "Les derniers 7 jours",
                lastMonth: "Les derniers 30 jours",
                older: "Plus vieux"
            }
        },
        sendEmail: {
            mainTitle: "Envoyer un mail",
            from: {
                title: "Expéditeur",
                placeholder: "Adresse de l'expéditeur"
            },
            to: {
                title: "Destinataire",
                placeholder: "Adresse du destinataire"
            },
            subject: {
                title: "Sujet",
                placeholder: "Mettre le sujet"
            },
            content: "Contenu html",
            templated: "Utiliser le template de CWCloud ?",
            success: "L'email a bien été envoyé",
            send: "Envoyer"
        },
        iot: {
            back: "Retour à l'aperçu IoT",
            objectTypesOverview: {
                mainTitle: "Types d'objets",
            },
            devicesOverview: {
                mainTitle: "Devices",
            },
            addObjectType: {
                mainTitle: "Ajouter un type d'objet",
            },
            updateObjectType: {
                mainTitle: "Mettre à jour le type d'objet",
            },
            addDevice: {
                mainTitle: "Ajouter un nouveau device"
            },
            addData: {
                mainTitle: "Ajouter des données",
            },
            importObjectType: {
                mainTitle: "Importer un type d'objet"
            },
            state: {
                graphicMode: {
                    title: "Mode graphique"
                },
                editorMode: {
                    title: "Mode éditeur"
                }
            },
            message: {
                createObjectTypeMessage: "Créer un type d'objet",
                createDeviceMessage: "Créer un device",
                objectTypeEmptyMessage: "Il n'y a pas encore de types d'objets",
                deviceEmptyMessage: "Il n'y a pas encore de devices",
                successAddObjectType: "Type d'objet ajouté avec succès",
                successCopyObjectTypeId: "Id du type d'objet copié avec succès",
                successDeleteObjectType: "Type d'objet supprimé avec succès",
                successDeleteObjectTypes: "Types d'objets supprimés avec succès",
                successUpdateObjectType: "Type d'objet mis à jour avec succès",
                successAddDevice: "Device ajouté avec succès.",
                successCopyDeviceId: "Id du device copié avec succès",
                successDeleteDevice: "Device supprimé avec succès",
                successAddData: "Données ajoutées avec succès",
                successImportObjectType: "Type d'objet importé avec succès",
                successExportObjectType: "Type d'objet exporté avec succès",
                confirmationEmailSent: "Un email a été envoyé au propriétaire de device (adresse du nom d'utilisateur) pour activer le device",
                errorDeleteObjectType: "An error occured while deleting the object type",
                errorUpdateObjectType: "An error occured while updating the object type",
                errorDeleteDevice: "An error occured while deleting the device",
                errorImportObjectType: "An error occured while importing the object type",
                errorExportObjectType: "An error occured while exporting the object type",
            },
            inputs: {
                is_public: "Public",
                name: {
                    title: "Nom",
                    placeholder: "Mettre le nom du type d'objet"
                },
                decodingFunction: {
                    title: "Fonction de décodage",
                    placeholder: "Mettre l'id de la fonction serverless"
                },
                triggers: {
                    title: "Déclencheurs",
                    noTriggers: "Il n'y a pas encore de déclencheurs",
                    triggerId: {
                        name: "Id du déclencheur",
                        placeholder: "Mettre l'id du déclencheur"
                    },
                    addModalTitle: "Ajouter un déclencheur",
                    editModalTitle: "Editer un déclencheur"
                },
                ownerEmail: {
                    title: "Email du propriétaire",
                    placeholder: "Mettre l'email du propriétaire"
                },
                objectTypeId: {
                    title: "Type d'objet",
                    placeholder: "Mettre l'id du type d'objet"
                },
                username: {
                    title: "Nom d'utilisateur",
                    placeholder: "Mettre le nom d'utilisateur"
                }
            },
            table: {
                name: "Nom",
                decodingFunctionId: "Id de la fonction de décodage",
                objectTypeId: "Id du type d'objet",
            },
            actions: {
                copyObjectTypeId: "Copier l'id du type d'objet",
                copyDeviceId: "Copier l'id du device",
                pairDevice: "Pairer un device",
            }
        },
        environmentOverview: {
            mainTitle: "Mettre à jour le nouvel environnement",
            back: "Retour aux environnements",
            createdAt: "Créé à",
            inputs: {
                name: {
                    title: "Nom",
                    placeholder: "Mettre le nom de l'environnement"
                },
                path: {
                    title: "Chemin",
                    placeholder: "Mettre le chemin de l'environnement"
                },
                logo_url: {
                    title: "Logo URL",
                    placeholder: "Mettre le logo url de l'environnement"
                },
                mainRole: {
                    title: "Rôle principal",
                    placeholder: "Choisir le rôle principal de l'environnement"
                },
                description: {
                    title: "Description",
                    placeholder: "Mettre le nom de l'environnement"
                },
                privacy: {
                    title: "Voulez-vous le garder privé?"
                },
                roles: {
                    title: "Modifiez votre liste de rôles"
                }
            },
            message: {
                successUpdate: "Environnement mis à jour avec succès",
                successDelete: "Environnement supprimé avec succès"
            }
        },
        addInstance: {
            mainTitle: "Créer une nouvelle instance",
            back: "Retour aux instances",
            inputs: {
                search: {
                    title: "Rechercher un instance",
                    placeholder: "Nom ou l'IP d'une instance"
                },
                name: {
                    title: "Choisissez le nom de votre instance",
                    subtitle: "Vous devez saisir le nom de votre projet.",
                    placeholder: "Nom de l'instance",
                    hint: "Vous devez saisir un nom d'instance"
                },
                type: {
                    title: "Sélectionnez un type",
                    subtitle: "Choisissez votre type d'instance"
                },
                project: {
                    title: "Sélectionnez votre projet",
                    subtitle: "Choisissez votre projet qui sera associé à cette instance"
                },
                addProject: {
                    title: "Ajouter un nouveau projet"
                },
                dns: {
                    title: "Sélectionner la zone dns",
                    subtitle: "Choisissez la zone DNS qui sera associée à cette instance"
                },
                environment: {
                    title: "Sélectionnez votre environnement",
                    subtitle: "Choisissez votre environnement"
                },
                zone: {
                    title: "Choisissez votre zone de disponibilité",
                    subtitle: "Vous devez saisir votre zone de disponibilité.",
                    placeholder: "Select a zone"
                }
            },
            message: {
                successAdd: "Instance créée avec succès"
            }
        },
        attachInstance: {
            mainTitle: "Attacher une nouvelle instance à",
            back: "Retour aux projets",
            inputs: {
                instance: {
                    title: "Sélectionnez votre instance",
                },
                playbook: {
                    title: "Sélectionnez votre instance",
                    subtitle: "Choisissez l'instance que vous souhaitez recréer",
                    project: "Projet",
                    instanceName: "Nom de l'instance"
                },
                zone: {
                    title: "Choisissez votre zone de disponibilité",
                    subtitle: "Vous devez saisir votre zone de disponibilité.",
                    placeholder: "Select a zone"
                },
                type: {
                    title: "Sélectionnez un type",
                    subtitle: "Choisissez votre type d'instance"
                },
            },
            message: {
                successAdd: "Instance créée avec succès"
            }
        },
        addRegistry: {
            mainTitle: "Créer une nouvelle registry",
            back: "Retour aux regitries",
            inputs: {
                name: {
                    title: "Choisissez le nom de votre registry",
                    subtitle: "Vous devez saisir le nom de votre projet.",
                    placeholder: "Nom de la registry",
                    hint: "Vous devez saisir un nom de registry"
                },
                type: {
                    title: "Sélectionnez un type",
                    subtitle: "Choisissez votre type du registry"
                },
                email: {
                    title: "Entrez l'adresse e-mail de l'utilisateur",
                    subtitle: "L'e-mail auquel l'bucket sera affectée.",
                    feedback: "Vous devez saisir l'adresse e-mail du propriétaire.",
                    placeholder: "E-mail"
                }
            }, message: {
                successAdd: "Registry créée avec succès"
            },
            errors: {
                missingEmailInput: "Email is requise",
            }
        },
        addBucket: {
            mainTitle: "Créer une nouvelle bucket",
            back: "Retour aux buckets",
            inputs: {
                name: {
                    title: "Choisissez le nom de votre bucket",
                    subtitle: "Vous devez saisir le nom de votre projet.",
                    placeholder: "Nom du bucket",
                    hint: "Vous devez saisir un nom de bucket",
                },
                type: {
                    title: "Sélectionnez un type",
                    subtitle: "Choisissez votre type d'bucket"
                },
                email: {
                    title: "Entrez l'adresse e-mail de l'utilisateur",
                    subtitle: "L'e-mail auquel l'bucket sera affectée.",
                    feedback: "Vous devez saisir l'adresse e-mail du propriétaire.",
                    placeholder: "E-mail"
                }
            }, message: {
                successAdd: "Bucket créée avec succès",
            },
            errors: {
                missingEmailInput: "Email est requis",
            }
        },
        adminIps: {
            title: "Adresses IP",
            subtitle: "Toutes les adresses IP vues par l'API, leur géolocalisation et les utilisateurs derrière. Une adresse IP utilisée par un compte administrateur ne peut pas être bannie.",
            ip: "Adresse IP",
            location: "Localisation",
            org: "Organisation / FAI",
            users: "Utilisateurs",
            days: "Jours vus",
            anonymous: "Anonyme",
            firstSeen: "Vue la première fois",
            lastSeen: "Vue la dernière fois",
            status: "Statut",
            allowed: "Autorisée",
            bannedStatus: "Bannie",
            ban: "Bannir",
            unban: "Débannir",
            banAnIp: "Bannir une adresse IP",
            banTitle: "Bannir une adresse IP",
            reason: "Motif",
            banned: "Adresse IP bannie",
            unbanned: "Adresse IP débannie",
            adminLinked: "Utilisée par un compte administrateur : ne peut pas être bannie",
            refreshGeo: "Rafraîchir la géolocalisation",
            noGeo: "Pas de géolocalisation",
            auditTrail: "Piste d'audit",
            copy: "Copier l'adresse IP",
            copied: "Adresse IP copiée",
            search: "Rechercher",
            searchPlaceholder: "IP, email, pays, ville, organisation, motif de ban...",
            filter: { all: "Toutes", banned: "Bannies", allowed: "Autorisées" },
            stats: { total: "Adresses IP", banned: "Bannies", seenToday: "Vues aujourd'hui", newToday: "Nouvelles aujourd'hui" },
            empty: "Aucune adresse IP",
            filteredByUser: "Filtré sur l'utilisateur",
            clearFilter: "retirer",
            userTitle: "Adresses IP",
            userEmpty: "Cet utilisateur n'a encore été vu avec aucune adresse IP",
            seeAll: "Tout voir",
        },
        adminAudit: {
            title: "Piste d'audit",
            subtitle: "Toutes les requêtes d'écriture faites sur l'API (qui, quoi, d'où, avec quel résultat) et les événements IP (première visite, ban, déban).",
            date: "Date",
            user: "Utilisateur",
            anonymous: "Anonyme",
            action: "Action",
            status: "Statut",
            ip: "Adresse IP",
            details: "Détails",
            search: "Rechercher",
            searchPlaceholder: "Email, chemin, IP, CID...",
            from: "Du",
            to: "Au",
            reset: "Réinitialiser",
            copied: "CID copié",
            empty: "Aucune entrée d'audit",
            filteredByUser: "Filtré sur l'utilisateur",
            clearFilter: "retirer",
        },
        adminApiKeys: {
            title: "Clefs d'API des utilisateurs",
            resource: "clef d'API",
            add: "Créer une clef d'API pour un utilisateur",
            addSubtitle: "La clef est générée pour l'utilisateur choisi : transmettez-la-lui, son secret n'est affiché qu'une fois.",
            user: "Utilisateur (email)",
            userHint: "L'utilisateur pour qui la clef est créée",
            name: "Nom",
            createdAt: "Créée le",
            empty: "Il n'y a pas encore de clef d'API",
            deleted: "Clef d'API supprimée",
        },
        addProject: {
            mainTitle: "Créer un nouveau projet",
            back: "Retour aux projects",
            inputs: {
                name: {
                    title: "Choisissez le nom de votre projet",
                    subtitle: "Vous devez saisir le nom de votre projet.",
                    placeholder: "Nom du projet"
                },
                type: {
                    title: "Sélectionnez un type",
                    subtitle: "Choisissez votre type de projet vm pour un instance ou k8s pour gérer des clusters kubernetes"
                },
                email: {
                    title: "Entrez l'adresse e-mail de l'utilisateur",
                    subtitle: "L'e-mail auquel l'instance sera affectée.",
                    feedback: "Vous devez saisir l'adresse e-mail du propriétaire.",
                    placeholder: "E-mail"
                },
                showOptions: {
                    bouton: "Afficher les options",
                    title: "Choisissez votre propre espace de travail Gitlab",
                    subtitle: "En ouvrant cette section, vous pouvez personnaliser l'endroit où vous souhaitez que votre projet soit créé"
                },
                repositoryType: {
                    title: "Choisissez le type du dépôt",
                    subtitle: "Git, ou scion : une gestion de sources faite pour les agents IA, qui demande un hôte gitness. Les instances et les déploiements fonctionnent avec les deux."
                },
                scionStorage: {
                    title: "Choisissez où le dépôt est stocké",
                    subtitle: "La clé secrète n'est envoyée qu'à l'hôte gitness, qui la chiffre",
                    inherited: "Hérité : le stockage du groupe le plus proche qui en a choisi un, sinon le disque de gitness",
                    disk: "Disque de gitness",
                    s3: "Stockage objet (S3) : un bucket AWS, Scaleway, OVHcloud, MinIO...",
                    endpoint: "Endpoint (vide pour AWS)",
                    region: "Région",
                    bucket: "Bucket (il doit exister)",
                    folder: "Dossier dans le bucket (optionnel)",
                    access_key: "Clé d'accès",
                    secret_key: "Clé secrète"
                },
                gitlabHost: {
                    title: "Hébergeur Gitlab",
                    subtitle: "L'hôte du serveur gitlab (Cela doit être une URL)",
                    placeholder: "hôte"
                },
                accessToken: {
                    title: "Token d'accès",
                    subtitle: "Afin de créer le projet et d'ajouter les configurations requises, vous devez fournir un token d'accès valide de votre compte (assurez-vous que ces portées sont activées: api, read_api,read_repository,write_repository)",
                    placeholder: "Token d'accès"
                },
                gitUsername: {
                    title: "Nom d'utilisateur Git",
                    subtitle: "Fournissez votre nom d'utilisateur enregistré dans l'application gitlab",
                    placeholder: "Nom d'utilisateur"
                },
                namespace: {
                    title: "Espace de noms",
                    subtitle: "Fournissez l'identifiant de l'espace de noms (ID de groupe) dans lequel le projet sera créé (assurez-vous que vous avez tous accès à ce groupe)",
                    placeholder: "ID de groupe"
                },
            },
            message: {
                successAdd: "Projet créé avec succès"
            }
        },
        addUser: {
            mainTitle: "Créer un nouvel utilisateur",
            back: "Retour aux utilisateurs",
            inputs: {
                email: {
                    placeholder: "E-mail"
                },
                password: {
                    placeholder: "Mot de passe"
                },
                companyName: {
                    placeholder: "Nom de l'entreprise"
                },
                registrationNumber: {
                    placeholder: "Numéro d'enregistrement"
                },
                address: {
                    placeholder: "Adresse"
                },
                contactInformations: {
                    placeholder: "Coordonnées"
                },
                access: {
                    title: "Accès",
                    adminAccess: "Admin",
                    userAccess: "Utilisateur"
                },
                disableEmails: {
                    title: "Désactiver les emails"
                }
            },
            errors: {
                missingEmailInput: "Email est requis",
                missingPasswordInput: "Mot de passe requis"
            },
            message: {
                successAdd: "Utilisateur ajouté avec succès"
            }
        },
        instanceOverview: {
            back: "Retour aux instances",
            fields: {
                title: "Informations sur l'instance",
                status: "Statut",
                environment: "Environnement",
                type: "Type",
                availabilityZone: "Zone de disponibilité",
                cores: "Cœurs",
                ram: "RAM",
                disk: "Disque",
                bandwidth: "Bande passante",
                volumes: "Volumes",
                localStorage: "Stockage local",
                publicIp: "IP publique",
                project: "Projet",
                deleteTitle: "Supprimer l'instance",
                warning: "Avertissement",
                deleteDescription: "Cette action supprimera tous vos volumes et données situés sur votre serveur de stockage. Notez que votre instance doit être sous tension ou arrêtée pour être supprimée."
            },
            buttons: {
                open: "Ouvrir l'instance",
                reboot: "Redémarrer l'instance",
                delete: "Supprimer l'instance",
                refresh: "Rafraîchir l'instance",
                refreshInProgress: "Rafraîchissement en cours",
                powerOn: "Allumer l'instance",
                powerOff: "Éteindre l'instance",
                protect: "Protéger l'instance",
                unprotect: "Déprotéger l'instance",
                upgradeOffer: "Changer d'offre"
            },
            upgradeOffer: {
                title: "Changer d'offre",
                current: "Type actuel :",
                newType: "Nouveau type",
                loading: "Chargement...",
                noType: "Aucun type disponible",
                databaseOnly: "Seul le type enregistré dans CWCloud est modifié : le serveur lui-même n'est pas redimensionné chez le fournisseur.",
                save: "Enregistrer"
            },
            message: {
                successDelete: "Instance supprimée avec succès",
                successUpdate: "Instance mise à jour avec succès",
                successRefresh: "Etat de l'instance est rafraichi avec succès"
            }
        },
        registryOverview: {
            back: "Retour aux registries",
            docker: {
                title: "Connexion docker",
                description: "Les commandes pour envoyer vos images avec la cli docker.",
                show: "Obtenir les identifiants docker",
                expires: "Ce mot de passe est valable jusqu'au",
                permanent: "Ce mot de passe n'expire pas : il change quand vous renouvelez les credentials."
            },
            labels: {
                registryId: "Id de registre",
                registryEndpoint: "Endpoint de registre",
                accessKey: "Clé d'accès",
                secretKey: "Clé secrète",
            },
            fields: {
                title: "Informations sur la registry",
                status: "Statut",
                type: "Type",
                region: "Région",
                deleteTitle: "Supprimer la registry",
                transferTitle: "Transférer la registry",
                warning: "Avertissement",
                deleteDescription: "Cette action supprimera tous vos images sur la registry.",
                transferDescription: "Cette action transférera tous vos images sur la registry."
            },
            buttons: {
                open: "Ouvrir",
                reboot: "Redémarrer",
                delete: "Supprimer la registry",
                transfer: "Transférer la registry",
                refresh: "Rafraîchir"
            },
            message: {
                successDelete: "Registry supprimée avec succès",
                successUpdate: "Registry mise à jour avec succès"
            }
        },
        explorer: {
            explore: "Explorer",
            refresh: "Rafraîchir",
            more: "Afficher la suite",
            loading: "Chargement...",
            empty: "Il n'y a rien ici.",
            copyPull: "Copier la commande docker pull",
            bucket: {
                back: "Retour au bucket",
                title: "Contenu du bucket",
                description: "Les dossiers et les fichiers de votre bucket."
            },
            registry: {
                back: "Retour à la registry",
                title: "Contenu de la registry",
                description: "Les images de votre registry, avec leurs empreintes et leurs tags."
            },
            table: {
                name: "Nom",
                size: "Taille",
                updated: "Modifié le",
                actions: "Actions",
                image: "Image",
                digest: "Empreinte (sha)",
                tags: "Tags"
            }
        },
        bucketOverview: {
            back: "Retour aux buckets",
            fields: {
                title: "Informations sur le bucket",
                status: "Statut",
                type: "Type",
                region: "Région",
                deleteTitle: "Supprimer le bucket",
                transferTitle: "Transférer le bucket",
                warning: "Avertissement",
                deleteDescription: "Cette action supprimera tous vos volumes et données situés sur votre bucket.",
                transferDescription: "Le transfert du bucket le rendra inaccessible à l'avenir."
            },
            buttons: {
                open: "Ouvrir",
                reboot: "Redémarrer",
                delete: "Supprimer le bucket",
                createKeys: "Créer les clefs",
                transfer: "Transférer le bucket",
                refresh: "Rafraîchir"
            },
            message: {
                successDelete: "Bucket supprimée avec succès",
                successUpdate: "Bucket mise à jour avec succès",
                successCreateKeys: "Les clefs du bucket ont été créées",
                successRefresh: "Etat de bucket est rafraichi avec succès"
            }
        },
        contact: {
            title: "Contact",
            inputs: {
                email: "Email",
                subject: "Sujet",
                message: "Message"
            },
            message: {
                missingEmail: "L'email est manquant",
                missingSubject: "Le sujet est manquant",
                missingMessage: "Le message est manquant",
                success: "Email de contact envoyer avec succès"
            }
        },
        support: {
            addNewTicket: "Ouvrir un nouveau ticket d'assistance",
            editTicket: "Modifier le ticket",
            editTicketReply: "Modifier la réponse du ticket",
            selectedProduct: "Produit sélectionné",
            selectProduct: "Sélectionner un produit",
            severityText: "Sévérité",
            ticketTitle: "Titre du ticket",
            openedTickets: "Ouverts",
            waitingTickets: "En attente",
            closedTickets: "Fermés",
            createdBy: "Créé par",
            selectSeverity: "Sélectionner la sévérité",
            back: "Retour aux tickets",
            description: "Description",
            dragAndDrop: "Glisser-déposer des fichiers ici, ou cliquer pour sélectionner des fichiers",
            reply: "Répondre",
            successDelete: "Ticket supprimées avec succès",
            issueCreated: "L'issue GitLab n'existait pas, elle a été recréée",
            successMultiDelete: "Tickets supprimées avec succès",
            updateFromKeyboardTip: "Astuce : appuyez sur Ctrl + Entrée pour répondre directement à partir du clavier",
            awaitCustomer: "Attente du client",
            awaitAgent: "Attente de l'agent",
            closed: "fermé",
            enterMessage: "Entrez votre message ici",
            severity: {
                low: 'Basse',
                medium: 'Moyenne',
                high: 'Elevée'
            },
            table: {
                id: "Ticket ID",
                subject: "Titre",
                created_at: "Crée",
                selected_product: "Produit",
                last_update: "Dernière modification",
                created_by: "Créé par",
            },
            message: {
                message_deleted: "Ce message a été supprimé",
            },
            attachedFiles: "Fichiers attachés",
            download: "Télécharger",
            loadingPreview: "Chargement de l'aperçu...",
            enlarge: "Cliquer pour agrandir",
        },
        adminRegistriesPage: {
            title: "OCI registries",
            description: "Ci-dessous, voici une liste de vos registries.",
            createInstance: "Créer une nouvelle registry",
            addInstance: "Ajouter une nouvelle registry",
            learnMore: "En savoir plus",
            emptyMessage: "Il n'y a pas de registry pour le moment.",
            createMessage: "Créez votre premier registry",
            table: {
                id: "ID",
                name: "Nom",
                size: "Taille",
                status: "État",
                created: "Créé",
                actions: "Actions",
                protection: "Protection",
                states: {
                    protected: "Protégé",
                    unprotected: "Non protégé"
                }
            },
            message: {
                successMultiDelete: "Registries supprimées avec succès"
            }
        },
        adminBucketsPage: {
            title: "Buckets",
            description: "Ci-dessous, voici une liste de vos buckets.",
            createInstance: "Créer un nouveau bucket",
            addInstance: "Ajouter un nouveau bucket",
            learnMore: "En savoir plus",
            emptyMessage: "Il n'y a pas de buckets pour le moment.",
            createMessage: "Créez votre premier bucket",
            table: {
                id: "ID",
                name: "Nom",
                size: "Taille",
                status: "État",
                created: "Créé",
                actions: "Actions"
            },
            message: {
                successMultiDelete: "Buckets supprimés avec succès"
            }
        },
        instancesPage: {
            title: "Instances",
            description: "Ci-dessous, voici une liste de vos instances. Vous pouvez éteindre, redémarrer, arrêter ou supprimer chaque instance.",
            createInstance: "Créer une nouvelle instance",
            addInstance: "Ajouter une nouvelle instance",
            learnMore: "En savoir plus",
            emptyMessage: "Il n'y a pas d'instance pour le moment.",
            createMessage: "Créez votre premiere instance",
            table: {
                id: "ID",
                name: "Nom",
                ip_address: "Adresse IP",
                size: "Taille",
                status: "État",
                created: "Créé",
                actions: "Actions"
            },
            forceActive: {
                title: "Forcer le statut actif",
                message: "Voulez-vous forcer le statut actif de l'instance",
                databaseOnly: "Seul le statut en base change : le serveur n'est pas vérifié. L'instance est ensuite considérée comme démarrée.",
                button: "Forcer en actif"
            },
            message: {
                successMultiDelete: "Instances supprimées avec succès"
            }
        },
        k8sApplications: {
            explore: {
                title: "Applications Déployées",
                description: "Ci-dessous se trouve la liste des applications déployées sur votre cluster Kubernetes. Vous pouvez déployer une application complète avec des ressources personnalisées en quelques clics.",
                deployApplication: "Déployer une application",
                learnMore: "En savoir plus",
                emptyMessage: "Il n'y a aucune application déployée à afficher pour le moment",
                searchLabel: "Nom de l'application déployée",
                searchPlaceholder: "Rechercher une application déployée par nom",
                table: {
                    id: "ID",
                    name: "Nom",
                    namespace: "Espace de noms sélectionné",
                    description: "Description",
                    totalResources: "Ressources totales",
                    creationDate: "Date de création",
                    actions: "Actions",
                    noDescription: "Aucune description trouvée"
                },
                successDelete: "Application déployée supprimée avec succès",
                successDeleteAll: "Toutes les applications déployées sélectionnées ont été supprimées avec succès",
                deleteDepApplication: "application déployée",
                delete: "Supprimer",
                edit: "Modifier les informations générales"
            },
            form: {
                backToExplore: "Retour à l'exploration",
                title: "Déployer une application",
                generalInfo: "Entrez des informations générales sur votre application",
                nameLabel: "Nom",
                namePlaceHolder: "Entrez un nom qui décrit cette application",
                autoGenerateNamespace: "Générer un namespace automatiquement",
                descriptionLabel: "Description",
                namespaceLabel: "Namespace",
                namespacePlaceHolder: "Entrez un namespace pour cette application",
                versionLabel: "Version",
                versionPlaceHolder: "Entrez une version pour cette application",
                descriptionPlaceholder: "Entrez une description de cette application",
                selectProject: "Sélectionner un projet",
                selectProjectSubtitle: "Choisissez un projet qui sera associé à cette application",
                project: "Projet",
                addNewProject: "Ajouter un nouveau projet",
                selectCluster: "Sélectionner un cluster",
                selectClusterSubtitle: "Choisissez un cluster qui sera associé à cette application",
                cluster: "Cluster",
                selectEnvironement: "Sélectionner un environnement",
                selectEnvironementSubtitle: "Choisissez un environnement",
                selectedProjectEnv: "Le projet sélectionné est utilisé avec cet environnement :",
                selectedProjectEnvWarn: "Si vous souhaitez de choising un autre environnement, vous devez changer le projet.",
                selectedEnvironment: {
                    title: "Environnement sélectionné",
                    subtitle: "Informations générales sur l'environnement sélectionné",
                    description: "Description : ",
                    charts: "Graphiques inclus : ",
                    createdAt: "Créé le : ",
                },
                chartsYaml: {
                    title: "Chart YAML",
                    subtitle: "Métadonnées sur le chart Helm",
                },
                valuesYaml: {
                    title: "Valeurs YAML",
                    subtitle: "Valeurs de configuration pour le chart Helm",
                },
                errors: {
                    couldntCreate: "Impossible de déployer l'application, veuillez vérifier vos saisies",
                }
            }
        },
        k8sEnvironments: {
            explore: {
                title: "Environnements Kubernetes",
                description: "Ci-dessous se trouve la liste de vos environnements Kubernetes.",
                addEnvironement: "Ajouter un environnement Kubernetes",
                updateEnvironment: "Mettre à jour l'environnement Kubernetes",
                learnMore: "En savoir plus",
                emptyMessage: "Il n'y a aucun environnement Kubernetes à afficher",
                searchPlaceholder: "Rechercher un environnement Kubernetes par nom",
                table: {
                    id: "ID",
                    name: "Nom",
                    description: "Description",
                    createdBy: "Créé par",
                    creationDate: "Date de création",
                    isPrivate: "Privé",
                    actions: "Actions"
                },
                noDescription: "Aucune description trouvée",
                successDelete: "Environnement Kubernetes supprimé avec succès",
                successDeleteAll: "Tous les environnements Kubernetes sélectionnés ont été supprimés avec succès",
                delete: "Supprimer",
                errors: {
                    upload: "Impossible de télécharger l'environnement Kubernetes"
                }
            },
            externalChartModal: {
                title: "Add external chart",
                name: "Name",
                namePlaceholder: "Enter a name for this chart",
                version: "Version",
                versionPlaceholder: "Enter a version for this chart",
                repository: "Repository",
                repositoryPlaceholder: "Enter a repository for this chart",
            },
            form: {
                backToExplore: "Retour à l'exploration",
                title: "Créer un environnement Kubernetes",
                generalInfo: "Entrez des informations générales sur votre environnement Kubernetes",
                nameLabel: "Nom",
                namePlaceHolder: "Entrez un nom qui décrit cet environnement Kubernetes",
                pathLabel: "Path",
                pathPlaceHolder: "Entrez un path pour cet environnement Kubernetes",
                descriptionLabel: "Description",
                descriptionPlaceholder: "Entrez une description de cet environnement Kubernetes",
                logoUrlLabel: "URL du logo",
                logoUrlPlaceholder: "Entrez l'URL du logo pour cet environnement Kubernetes",
                export: "Exporter",
                isPrivate: "Voulez-vous le garder privé ?",
                selectCharts: "Charts pour votre environnement",
                createSuccess: "Environnement Kubernetes créé avec succès",
                updateSuccess: "Environnement Kubernetes mis à jour avec succès",
                externalChartAlreadyExist: "Chart avec ce nom existe déjà",
                errors: {
                    couldntCreate: "Impossible de créer l'environnement Kubernetes, veuillez vérifier vos saisies",
                    couldntUpdate: "Impossible de mettre à jour l'environnement Kubernetes, veuillez vérifier vos saisies",
                    mustSelectChart: "Veuillez sélectionner au moins un graphique"
                }
            }
        },
        kubernetesDashboardPages: {
            sidebar: {
                clusters: "Clusters",
                deployments: {
                    title: "Déploiements",
                    explore: "Explorer",
                    add: "Ajouter",
                },
                clusterOverview: {
                    title: "Vue d'ensemble du cluster",
                },
                serviceDiscovery: {
                    title: "Découverte de services",
                    services: "Services",
                    ingress: "Ingress",
                    horizontalPodAutoscaler: "HPod Autoscaler",
                },
                storage: {
                    title: "Stockage",
                    persistentVolume: "Volume persistant",
                    configMap: "Config Map",
                    secrets: "Secrets",
                },
                workloads: {
                    title: "Charges de travail",
                    deployments: "Déploiements",
                },
            },
            common: {
                editYaml: "Éditer YAML",
                updateYaml: "Mettre à jour YAML",
                backToForm: "Retour au formulaire",
                form: {
                    remove: "Supprimer",
                    key: "Clé",
                    keyHolder: "par exemple clé",
                    value: "Valeur",
                    valueHolder: "par exemple valeur",
                    addSelector: "Sélecteur",
                    label: "Étiquette",
                    labels: "Étiquettes",
                    annotation: "Annotation",
                    annotations: "Annotations",
                    name: "Nom",
                    nameHolder: "Entrer un nom unique",
                    namespace: "Espace de noms",
                    namespaceHolder: "Sélectionner un espace de noms",
                    description: "Description",
                    descriptionHolder: "Entrer une description",
                    metadata: "Métadonnées",
                },
                table: {
                    name: "Nom",
                    namespace: "Espace de noms",
                    age: "Âge",
                    actions: "Actions",
                }
            },
            k8sObjectMenuActions: {
                edit: "Modifier",
                editYaml: "Modifier YAML",
                download: "Télécharger YAML",
                delete: "Supprimer",
            },
            clusterOverview: {
                title: "Tableau de bord du cluster",
                podsTitle: "Pods",
                totalNamespaces: "Espaces de noms",
                totalNodes: "Nœuds",
                deploymentsTitle: "Déploiements",
                kubernetesVersion: "Version de Kubernetes",
                platform: "Plateforme",
                name: "Nom",
                namespace: "Namespace",
                clusterPods: "Pods du cluster",
                cpu: "CPU",
                memory: "Mémoire",
                used: "Utilisé",
                unknown: "Inconnu",
                emptyPodsMessage: "Il n'y a aucun pod à afficher pour le moment",
                pods: {
                    title: "Pods du cluster",
                    placeholder: "Rechercher un pod par nom",
                    ip: "IP",
                    status: "Statut",
                    emptyMessage: "Il n'y a aucun pod à afficher pour le moment",
                },
                deployments: {
                    title: "Deploiments du cluster",
                    placeholder: "Rechercher un déploiement par nom",
                    ready: "Prêt",
                    upToDate: "A jour",
                    age: "Age",
                    emptyMessage: "Il n'y a aucun déploiement à afficher pour le moment",
                },
            },
            deployedApplications: {
                explore: {
                    title: "Déploiement de l'application",
                    description: "Ci-dessous se trouve la liste des applications déployées sur votre cluster Kubernetes. Vous pouvez déployer une application complète avec des ressources personnalisées en quelques clics.",
                    deployApplication: "Déployer une application",
                    learnMore: "En savoir plus",
                    emptyMessage: "Il n'y a aucune application déployée à afficher pour le moment",
                    searchLabel: "Nom de l'application déployée",
                    searchPlaceholder: "Rechercher une application déployée par nom",
                    table: {
                        id: "ID",
                        name: "Nom",
                        version: "Version",
                        namespace: "Namespace",
                        description: "Description",
                        totalResources: "Ressources totales",
                        creationDate: "Date de création",
                        actions: "Actions",
                        noDescription: "Aucune description trouvée"
                    },
                    successDelete: "Application déployée supprimée avec succès",
                    successDeleteAll: "Toutes les applications déployées sélectionnées ont été supprimées avec succès",
                    deleteDepApplication: "application déployée",
                    delete: "Supprimer"
                },
                form: {
                    backToExplore: "Retour à l'exploration des déploiements",
                    title: "Créer un nouveau déploiement d'application ou service",
                    objectsList: "Choisir des objets",
                    valuesYamlFile: "Fichier values pour l'application",
                },
                createSuccess: "Application déployée avec succès",
                updateSuccess: "Application mise à jour avec succès",
                errors: {
                    couldntCreate: "Impossible de créer l'application, veuillez vérifier vos entrées",
                }
            },
            k8sAppOverview: {
                back: "Retour à l'exploration des applications",
                pods: "Pods",
                containers: "Conteneurs",
                fields: {
                    title: "Informations sur l'application Kubernetes",
                    name: "Nom",
                    namespace: "Namespace",
                    environment: "Environnement",
                    project: "Projet",
                },
                tableContainers: {
                    name: "Nom",
                    image: "Image",
                    isStarted: "Démarré",
                    restartCount: "Compteur de redémarrage",
                    state: "État",
                    port: "Port",
                },
                tablePods: {
                    name: "Name",
                    ip: "IP",
                    startTime: "Heure de début",
                    state: "État",
                },
                emptyContainerMessage: "Il n'y a aucun conteneur à afficher pour le moment",
            },
            serviceDisovery: {
                services: {
                    explore: {
                        title: "Services",
                        description: "Ci-dessous, voici une liste des services de votre cluster Kubernetes. Vous pouvez créer, mettre à jour ou supprimer directement des services de votre cluster.",
                        createServiceDescription: "Ajouter un nouveau service",
                        learnMore: "En savoir plus",
                        emptyMessage: "Il n'y a pas de services pour le moment.",
                        searchLabel: "Nom du service",
                        searchPlaceholder: "Rechercher un service par nom",
                        table: {
                            name: "Nom",
                            namespace: "Namespaces",
                            target: "Cible",
                            selector: "Sélecteur",
                            type: "Type",
                            age: "Âge",
                            actions: "Actions",
                            pods: "Pods",
                        },
                        successDelete: "Service supprimé avec succès",
                    },
                    form: {
                        backToExplore: "Retour à l'exploration des services",
                        title: "Créer un nouveau service",
                        updateTitle: "Mettre à jour le service: ",
                        serviceDescription: "Les services vous permettent de définir un ensemble logique de pods auxquels on peut accéder avec une seule adresse IP et un seul port.",
                        form: {
                            portName: "Nom du port",
                            portNameHolder: "monport",
                            listPort: "Port d'écoute",
                            listPortHolder: "par exemple 8080",
                            protocol: "Protocole",
                            targetPort: "Port cible",
                            targetPortHolder: "par exemple 80",
                            remove: "Supprimer",
                            addPort: "Ajouter un port",
                            ipAddresses: "Adresses IP",
                            ipAddressesHolder: "par exemple xxx.xxx.xxx.xxx",
                            externalIps: "IP externes",
                            externalIpsHolder: "par exemple xxx.xxx.xxx.xxx",
                            addExternalIp: "IP externe",
                            affinityDisabled: "Désactivé",
                            affinityEnabled: "Activé (ClientIP)",
                            sessionStickyTime: "Durée de persistance de session",
                            sessionStickyTimeHolder: "par exemple 1000"
                        },
                        successCreate: "Service créé avec succès"
                    }
                },
                ingresses: {
                    explore: {
                        title: "Ingress",
                        description: "Ci-dessous, voici une liste des ingress de votre cluster Kubernetes. Vous pouvez créer, mettre à jour ou supprimer directement des ingress de votre cluster.",
                        createIngressDescription: "Ajouter un nouveau ingress",
                        learnMore: "En savoir plus",
                        emptyMessage: "Il n'y a pas d'ingress pour le moment.",
                        searchLabel: "Nom de l'ingress",
                        searchPlaceholder: "Rechercher un ingress par nom",
                        table: {
                            name: "Nom",
                            namespace: "Namespaces",
                            ingressClassName: "Nom de la classe Ingress",
                            host: "Hôte",
                            path: "Chemin",
                            target: "Cible",
                            age: "Âge",
                            actions: "Actions",
                        },
                        successDelete: "Ingress supprimé avec succès",
                        successCreate: "Ingress créé avec succès",
                    },
                    form: {
                        title: "Créer un nouveau ingress",
                        updateTitle: "Mettre à jour l'ingress: ",
                        rules: "Règles",
                        defaultBackend: "Backend par défaut",
                        Certificates: "Certificats",
                        ingressClass: "Classe Ingress",
                        requestHost: "Hôte de la requête",
                        requestHostHolder: "par exemple example.com",
                        path: "Chemin",
                        pathHolder: "par exemple /",
                        targetService: "Service cible",
                        targetServiceHolder: "Sélectionner un service",
                        port: "Port",
                        portHolder: "par exemple 80",
                        certificate: "Certificat",
                        certificateHolder: "Sélectionner un certificat",
                        host: "Hôte",
                        hostHolder: "par exemple example.com",
                        addPort: "Ajouter un port",
                        remove: "Retirer",
                        addRule: "Ajouter une règle",
                        addHost: "Ajouter un hôte",
                        addCertificate: "Ajouter un certificat",
                        backToExplore: "Retour à l'exploration des ingress"
                    }
                },

            },
            storage: {
                secrets: {
                    explore: {
                        title: "Secrets",
                        description: "Ci-dessous, voici une liste des secrets de votre cluster Kubernetes. Vous pouvez créer, mettre à jour ou supprimer directement des secrets de votre cluster.",
                        createSecretsDescription: "Ajouter un nouveau secret",
                        learnMore: "En savoir plus",
                        emptyMessage: "Il n'y a pas de secrets pour le moment.",
                        searchLabel: "Nom du secret",
                        searchPlaceholder: "Rechercher un secret par nom",
                        successDelete: "Secret supprimé avec succès",
                        addNewSecret: "Ajouter un nouveau secret",
                        table: {
                            name: "Nom",
                            namespace: "Namespaces",
                            type: "Type",
                        },
                    },
                    form: {
                        title: "Créer un nouveau secret",
                        updateTitle: "Mettre à jour le secret: ",
                        data: "Données",
                        key: "Clé",
                        keyHolder: "par exemple clé",
                        value: "Valeur",
                        valueHolder: "par exemple valeur",
                        backToExplore: "Retour à l'exploration des secrets",
                        addData: "Ajouter"
                    }
                },
                configMaps: {
                    explore: {
                        title: "ConfigMaps",
                        description: "Ci-dessous se trouve la liste des ConfigMaps de votre cluster Kubernetes. Vous pouvez créer, mettre à jour ou supprimer directement des ConfigMaps de votre cluster.",
                        createServiceDescription: "Créer une nouvelle ConfigMap",
                        learnMore: "En savoir plus",
                        emptyMessage: "Il n'y a aucune ConfigMap pour le moment.",
                        searchLabel: "Nom de la ConfigMap",
                        searchPlaceholder: "Rechercher une ConfigMap par nom",
                        table: {
                            name: "Nom",
                            namespace: "Espace de noms",
                            type: "Type de données",
                            age: "Âge",
                            actions: "Actions",
                        },
                        successDelete: "ConfigMap supprimée avec succès"
                    },
                    form: {
                        data: "Data",
                        binaryData: "Data Binaires",
                        backToExplore: "Retour à l'exploration des ConfigMaps",
                        title: "Créer une ConfigMap",
                        updateTitle: "Mettre à jour la ConfigMap : ",
                        successCreate: "ConfigMap créée avec succès",
                    }
                }
            },
        },
        kubernetesMainPage: {
            title: "Clusters Kubernetes",
            description: "Ci-dessous se trouve la liste de vos clusters Kubernetes. Vous pouvez éteindre, redémarrer, arrêter ou supprimer chaque cluster.",
            importExisting: "Importer un cluster existant avec kubeconfig",
            searchPlaceholder: "Rechercher un cluster Kubernetes par nom",
            learnMore: "En savoir plus",
            emptyMessage: "Il n'y a aucun cluster pour le moment.",
            deleteSuccess: "Cluster lié supprimé avec succès",
            multipleDeleteSuccess: "Clusters liés supprimés avec succès",
            table: {
                id: "ID",
                name: "Nom",
                created: "Créé",
                actions: "Actions",
                provider: "Fournisseur",
                version: "Version",
                cpu: "CPU",
                memory: "Mémoire",
                pods: "Pods",
            },
            addKubeConfig: {
                message: {
                    successAdd: "Kubeconfig ajouté avec succès",
                    errorAdd: "Kubeconfig couldn't be added, please check your file"
                },
                inputs: {
                    file: "Sélectionnez votre fichier kubeconfig",
                    project: {
                        subtitle: "Choisissez votre projet qui sera utilisé pour gérer vos clusters",
                    }
                }
            }
        },
        dnsRecordsPage: {
            explore: {
                title: "Enregistrements DNS",
                description: "Ci-dessous se trouve la liste de vos enregistrements DNS. Vous pouvez créer ou supprimer directement des enregistrements DNS de votre cluster.",
                learnMore: "Learn more",
                addDnsRecord: "Ajouter un nouvel enregistrement DNS",
                emptyMessage: "Il n'y a pas d'enregistrement DNS pour le moment.",
                searchPlaceholder: "Rechercher un enregistrement DNS par nom",
                copyRecord: "Copier url de l'enregistrement",
                table: {
                    name: "Nom",
                    zone: "Zone",
                    data: "data(target)",
                    ttl: "TTL",
                    type: "Type",
                    actions: "Actions",
                }
            },
            form: {
                backToExplore: "Retour à l'exploration des enregistrements DNS",
                title: "Créer un nouvel enregistrement DNS",
                nameLabel: "Nom de l'enregistrement",
                namePlaceHolder: "Entrez un nom pour cet enregistrement ex: exemple.com",
                typeLabel: "Type",
                selectTypeSubtitle: "Selectionnez un type pour cet enregistrement",
                ttlLabel: "TTL",
                ttlPlaceHolder: "Entrez un TTL pour cet enregistrement",
                targetLabel: "Cible",
                targetPlaceHolder: "Entrez le cible( ipv4-ipv6 etc ) pour cet enregistrement",
                selectZone: "Sélectionner une zone",
                zoneLabel: "Zone",
                selectZoneSubtitle: "Sélectionnez une zone pour cet enregistrement",
                invalid: "Ce champ est requis ou invalide",
            },
            message: {
                searchTip: "Astuce : vous pouvez filtrer les enregistrements DNS par leur type en écrivant ':' devant le nom du type dans la barre de recherche",
                successDelete: "Enregistrement DNS supprimé avec succès",
                successDeleteAll: "Tous les enregistrements DNS sélectionnés ont été supprimés avec succès",
                successCopyRecord: "Enregistrement DNS copié avec succès",
                creating: "Création de l'enregistrement DNS %(name)s en cours...",
                successCreate: "Enregistrement DNS %(name)s créé avec succès",
                errorCreate: "L'enregistrement DNS %(name)s n'a pas pu être créé",
                unknownCreate: "L'état de l'enregistrement DNS %(name)s est inconnu : vérifiez la liste des enregistrements",
            }
        },
        projectOverview: {
            back: "Retour aux projets",
            fields: {
                title: "Informations sur le projet",
                status: "Statut",
                type: "Type",
                owner: "Propriétaire",
                availabilityZone: "Zone de disponibilité",
                activeInstances: "Instances actives",
                numberPlaybooks: "Nombre de playbooks",
                numberDeployments: "Nombre de déploiements",
                playbooks: "Playbooks",
                regenerateDeletedInstances: "Régénérer les instances supprimées",
                instances: {
                    title: "Instances",
                    hint: "Cette action vous permet de choisir une instance supprimée qui était attachée à ce projet auparavant et de la recréer.",
                    linkName: "Ici"
                },
                link: {
                    title: "Lien",
                    hint: "Ouvrir le lien"
                },
                localStorage: "Stockage local",
                deleteTitle: "Supprimer le projet",
                transferTitle: "Transférer le projet",
                warning: "Avertissement",
                emptyInstances: "Aucune instance active n'est attachée à ce projet.",
                emptyPlaybook: "Aucun playbook n'est attaché à ce projet.",
                emptyDeployments: "Aucun déploiement n'est attaché à ce projet.",
                deleteDescription: "Cette action supprimera votre projet Gitlab et toutes les modifications que vous avez apportées au projet seront perdues. Notez que ce n'est pas réversible.",
                transferDescription: "Le transfert du projet le rendra inaccessible à l'avenir. Notez que toutes les instances de ce projet seront également transférées"
            },
            buttons: {
                open: "Ouvrir",
                delete: "Supprimer le projet",
                transfert: "Transférer",
                attachInstance: "Attacher une instance",
            },
            message: {
                successDelete: "Projet supprimé avec succès",
                successMultiDelete: "Projets supprimés avec succès",
            }
        },
        projectsPage: {
            title: "Projets",
            description: "Ci-dessous, voici une liste de vos projets git qui contiennent la configuration ansible de vos instances ou le déploiement des charts de votre cluster k8s.",
            createProject: "Créer un nouveau projet",
            addProject: "Ajouter un nouveau projet",
            learnMore: "En savoir plus",
            emptyMessage: "Il n'y a pas de projet pour le moment.",
            createMessage: "Créez votre premier projet",
            table: {
                id: "ID",
                name: "Nom",
                numberOfInstances: "N instances",
                numberOfClusters: "N clusters",
                type: "Type",
                actions: "Actions",
                ownedBy: "Propriétaire",
            }
        },
        usersPage: {
            title: "Utilisateurs",
            createUser: "Créer un nouvel utilisateur",
            addUser: "Ajouter un nouvel utilisateur",
            enabledFeaturesDistribution: "Distribution des fonctionnalités activées",
            monthlyUserRegistrations: "Inscriptions mensuelles des utilisateurs",
            userRoleDistribution: "Distribution des rôles des utilisateurs",
            statistics: "Statistiques",
            table: {
                id: "ID",
                email: "E-mail",
                adminAccess: "Accès administrateur",
                confirmation: "Confirmation",
                block: "Bloqué",
                created: "Créé à",
                actions: "Actions"
            },
            message: {
                userIsNotConfirmedYet: "L'utilisateur n'est pas encore confirmé",
                userIsAlreadyConfirmed: "L'utilisateur est déjà confirmé",
            }
        },
        environmentsPage: {
            title: "Environnements",
            createEnvironment: "Créer un nouvel environnement",
            addEnvironment: "Ajouter un nouvel environnement",
            importEnvironment: "Importer un environnement",
            duplicate: {
                action: "Dupliquer",
                title: "Dupliquer l'environnement %(name)s",
                name: "Nom du nouvel environnement",
                path: "Chemin du nouvel environnement",
                submit: "Dupliquer",
                success: "Environnement %(name)s créé avec succès",
                errors: {
                    nameRequired: "Le nom est obligatoire",
                    pathRequired: "Le chemin est obligatoire",
                    nameTaken: "Un environnement avec ce nom existe déjà",
                    pathTaken: "Un environnement avec ce chemin existe déjà"
                }
            },
            table: {
                id: "ID",
                name: "Nom",
                path: "Chemin",
                private: "Privé",
                created: "Créé à",
                actions: "Actions"
            }
        },
        userOverview: {
            back: "Retour aux utilisateurs",
            fields: {
                id: "ID",
                email: "E-mail",
                createdAt: "Créé à",
            },
            inputs: {
                email: "E-mail",
                newPassword: {
                    title: "Nouveau mot de passe",
                    placeholder: "Mettez un nouveau mot de passe",
                },
                confirmPassword: {
                    title: "Confirmer le mot de passe",
                    placeholder: "Confirmez votre mot de passe"
                }
            },
            table: {
                name: "Nom",
                size: "Taille",
                status: "État",
                created: "Créé à"
            },
            info: {
                instances: {
                    title: "Nombre d'instances",
                    unit: "Instances"
                },
                projects: {
                    title: "Nombre de projets",
                    unit: "Projets"
                }
            },
            buttons: {
                resetPassword: "Réinitialiser le mot de passe",
                redémarrage: "Redémarrer",
                delete: "Supprimer l'instance"

            },
            message: {
                successDelete: "L'utilisateur a été supprimé avec succès",
                successUpdate: "L'utilisateur a été mis à jour avec succès"
            }
        },
        contactForm: {
            name: "Nom",
            back: "Retour aux formulaires",
            addNew: "Ajouter un nouveau formulaire",
            formOverview: "Vue d'ensemble du formulaire",
            overview: {
                mainTitle: "Formulaires de contact",
            },
            message: {
                fieldsRequired: "Il manque des champs obligatoires",
                errorFetchingForms: "Impossible de récupérer les formulaires",
                created: "Formulaire crée avec succès",
                updated: "Formulaire mis à jour avec succès",
                deleted: "Formulaire supprimé avec succès",
                errorUpdatingContactForm: "Impossible de mettre à jour le formulaire",
                userRequired: "L'utilisateur est requis",
                emptyMessage: "Aucun formulaire à afficher pour le moment",
                createMessage: "Créez votre premier formulaire",
                creationError: "Impossible de créer le formulaire",
                successCopyId: "Id du formulaire copié avec succès"
            },
            table: {
                name: "Nom",
                mail_from: "Expéditeur",
                mail_to: "Destinataire",
                updatedAt: "Mis à jour le",
                ownedBy: "Propriétaire"
            },
            actions: {
               copyFormId: "Copier l'id du formulaire"
            },
            inputs: {
                name: {
                    title: "Nom",
                    placeholder: "Entrez un nom pour ce formulaire"
                },
                mail_from: {
                    title: "Expéditeur",
                    placeholder: "Entrez un email d'expédition pour ce formulaire"
                },
                mail_to: {
                    title: "Destinataire",
                    placeholder: "Entrez un email de destinataire pour ce formulaire"
                },
                copyright_name: {
                    title: "Nom du copyright",
                    placeholder: "Entrez le nom du copyright"
                },
                logo_url: {
                    title: "Logo URL",
                    placeholder: "Entrez l'URL du logo"
                },
                trusted_ips: {
                    title: "IPs de confiance",
                    placeholder: "Entrez les ips de confiance séparées par ;"
                },
                owner: {
                    title: "Propriétaire",
                    placeholder: "Sélectionnez un propriétaire pour ce formulaire",
                },
                support_ticket: {
                    title: "Ticket de support",
                    help: "Ouvrir aussi un ticket de support (et son issue GitLab) pour chaque demande, en plus de l'e-mail"
                }
            }
        },
        monitor: {
            name: "Nom",
            back: "Retour aux moniteurs",
            details: "Détails du moniteur",
            is_active: "Est actif",
            addNewMonitor: "Ajouter un nouveau moniteur",
            optionalSettings: "Paramètres optionnels",
            monitorOverview: "Vue d'ensemble du moniteur",
            overview: {
                mainTitle: "Moniteurs"
            },
            table: {
                name: "Nom",
                family: "Famille",
                type: "Type",
                url: "URL",
                status: "Statut",
                updatedAt: "Mis à jour le",
                actions: "Actions",
                method: "Méthode",
                timeout: "Délai",
                ownedBy: "Propriétaire",
                responseTime: "Temps de réponse"
            },
            message: {
                successCopyId: "ID du moniteur copié dans le presse-papiers",
                errorFetchMonitors: "Impossible de récupérer les moniteurs",
                successDelete: "Moniteur supprimé avec succès",
                errorDelete: "Impossible de supprimer le moniteur",
                successDeleteMultiple: "Moniteurs supprimés avec succès",
                emptyMessage: "Aucun moniteur à afficher pour le moment",
                createMessage: "Créez votre premier moniteur",
                unsavedChangesWarning: "Vous avez des modifications non enregistrées, êtes-vous sûr de vouloir quitter ?",
                errorLoading: "Impossible de charger le moniteur",
                successUpdate: "Moniteur mis à jour avec succès",
                errorUpdate: "Impossible de mettre à jour le moniteur",
                nameAndUrlRequired: "Nom et URL sont requis",
                monitorCreated: "Moniteur créé avec succès",
                errorCreatingMonitor: "Impossible de créer le moniteur",
                errorFetchingMonitor: "Impossible de récupérer le moniteur",
                monitorUpdated: "Moniteur mis à jour avec succès",
                errorUpdatingMonitor: "Impossible de mettre à jour le moniteur",
                userRequired: "L'utilisateur est requis"
            },
            actions: {
                copyId: "Copier l'ID"
            },
            inputs: {
                name: {
                    title: "Nom",
                    placeholder: "Entrez un nom pour ce moniteur"
                },
                url: {
                    title: "URL",
                    placeholder: "Entrez l'URL pour ce moniteur"
                },
                family: {
                    title: "Famille",
                    placeholder: "Sélectionnez une famille pour ce moniteur",
                    all: "Tous"
                },
                method: {
                    title: "Méthode",
                    placeholder: "Sélectionnez une méthode pour ce moniteur"
                },
                requestConfiguration: {
                    title: "Configuration de la requête"
                },
                expectedHttpCode: {
                    title: "Code HTTP attendu",
                    placeholder: "Entrez le code HTTP attendu pour ce moniteur"
                },
                timeout: {
                    title: "Délai (Secondes)",
                    placeholder: "Entrez le délai pour ce moniteur"
                },
                description: {
                    title: "Description",
                    placeholder: "Entrez une description pour ce moniteur"
                },
                type: {
                    title: "Type",
                    placeholder: "Sélectionnez un type pour ce moniteur"
                },
                expectedContain: {
                    title: "Body doit contenir",
                    placeholder: "Entrez un extrait du body attendu par la réponse de ce moniteur"
                },
                authentification: {
                    title: "Authentification"
                },
                username: {
                    title: "Nom d'utilisateur",
                    placeholder: "Entrez le nom d'utilisateur pour ce moniteur"
                },
                password: {
                    title: "Mot de passe",
                    placeholder: "Entrez le mot de passe pour ce moniteur"
                },
                headers: {
                    title: "En-têtes",
                    placeholder: "Entrez les en-têtes pour ce moniteur",
                    noHeaders: "Aucun en-tête",
                    addHeader: "Ajouter un en-tête",
                    editHeader: "Modifier l'en-tête"
                },
                headerName: {
                    title: "Nom de l'en-tête",
                    placeholder: "Entrez le nom de l'en-tête pour ce moniteur"
                },
                headerValue: {
                    title: "Valeur de l'en-tête",
                    placeholder: "Entrez la valeur de l'en-tête pour ce moniteur"
                },
                owner: {
                    title: "Propriétaire",
                    placeholder: "Sélectionnez un propriétaire pour ce moniteur"
                },
                body: {
                    title: "Body",
                    placeholder: "Entrez le body pour la requête"
                },
                checkTls: {
                    title: "Vérifier le TLS",
                    placeholder: "Vérifiez le TLS pour ce moniteur"
                },
                logLevel: {
                    title: "Notifier que les échecs",
                    placeholder: "Sélectionnez un log level pour ce moniteur"
                }
            },
            buttons: {
                addHeader: "Ajouter un en-tête"
            }
        },        
        pageNotFound: {
            message: "Page introuvable",
            description: "La page que vous recherchez n'existe pas"
        }
    }
}
