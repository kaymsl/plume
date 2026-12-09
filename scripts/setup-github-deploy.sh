#!/bin/bash
# Configure une seule fois : GitHub Actions peut publier Plume sur Firebase sans clé ni mot de passe.
set -e
P=plume-13a4f; REPO=kaymsl/plume
N=$(gcloud projects describe $P --format='value(projectNumber)')
SA=github-deploy@$P.iam.gserviceaccount.com
echo "1/5 Services"; gcloud services enable iam.googleapis.com iamcredentials.googleapis.com sts.googleapis.com firebasehosting.googleapis.com --project $P
echo "2/5 Compte de publication"; gcloud iam service-accounts describe $SA --project $P >/dev/null 2>&1 || gcloud iam service-accounts create github-deploy --display-name="GitHub Plume" --project $P
echo "3/5 Droits"; for R in roles/firebasehosting.admin roles/serviceusage.serviceUsageConsumer roles/firebase.viewer; do gcloud projects add-iam-policy-binding $P --member=serviceAccount:$SA --role=$R --condition=None -q >/dev/null; done
echo "4/5 Confiance GitHub"; gcloud iam workload-identity-pools describe github --location=global --project $P >/dev/null 2>&1 || gcloud iam workload-identity-pools create github --location=global --display-name=GitHub --project $P
gcloud iam workload-identity-pools providers describe github-plume --location=global --workload-identity-pool=github --project $P >/dev/null 2>&1 || gcloud iam workload-identity-pools providers create-oidc github-plume --location=global --workload-identity-pool=github --issuer-uri=https://token.actions.githubusercontent.com --attribute-mapping="google.subject=assertion.sub,attribute.repository=assertion.repository" --attribute-condition="assertion.repository=='$REPO'" --project $P
echo "5/5 Lien"; gcloud iam service-accounts add-iam-policy-binding $SA --role=roles/iam.workloadIdentityUser --member="principalSet://iam.googleapis.com/projects/$N/locations/global/workloadIdentityPools/github/attribute.repository/$REPO" --project $P -q >/dev/null
echo "PLUME_OK projects/$N/locations/global/workloadIdentityPools/github/providers/github-plume"
