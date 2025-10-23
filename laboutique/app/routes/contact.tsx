// app/routes/contact.tsx
export default function Contact() {
    return (
      <main className="container mx-auto p-8">
        <div className="mx-auto bg-gray-800 p-8 rounded-lg">
          <h1 className="text-3xl font-bold border-b pb-4 mb-6">Contact — LaBoutique</h1>
          
          <p className="mb-6">
            Vous avez une question, une suggestion ou besoin d’aide ? Notre équipe est là pour vous répondre rapidement.
          </p>
  
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-3">Moyens de contact</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li><strong className="font-semibold text-white">Formulaire en ligne :</strong> Utilisez le formulaire de contact (nom, email, sujet, message). Nous répondons généralement sous 24 heures ouvrées.</li>
                <li><strong className="font-semibold text-white">Email :</strong> support@laboutique.fr</li>
                <li><strong className="font-semibold text-white">Téléphone :</strong> +33 1 23 45 67 89 — du lundi au vendredi, 9h–17h.</li>
              </ul>
            </div>

            <div>
                <h2 className="text-2xl font-semibold mb-3">Suivi de commande</h2>
                    <p className="text-gray-300">
                    Pour toute question concernant une commande, indiquez : numéro de commande, nom et email utilisés lors de l’achat. Nous vous fournirons le statut, l’estimation de livraison et les options de retour.
                    </p>
            </div>

            <div>
                <h2 className="text-2xl font-semibold mb-3">Retours & échanges</h2>
                    <p className="text-gray-300">
                    Consultez notre page « Retours & Remboursements » pour les conditions détaillées. Pour effectuer un retour, contactez-nous par email ou via le formulaire et nous vous enverrons les instructions et l’étiquette de retour.
                    </p>
            </div>
            
            <div>
                <h2 className="text-2xl font-semibold mb-3">Partenariats et presse</h2>
                    <p className="text-gray-300">
                    Pour les demandes commerciales, collaborations ou relations presse, écrivez à partenariats@laboutique.fr avec votre proposition et vos coordonnées.
                    </p>
            </div>
  
            <div>
              <h2 className="text-2xl font-semibold mb-3">Adresse</h2>
              <p className="text-gray-300">
                LaBoutique — Service client<br/>
                123 Rue de la vallée, 76000 Rouen, France
              </p>
            </div>
  
            <div>
              <h2 className="text-2xl font-semibold mb-3">Horaires de réponse</h2>
              <p className="text-gray-300">
              Nous traitons les messages du lundi au vendredi. Réponse standard : sous 24–48 heures ouvrées. En période de forte affluence (soldes, fêtes), les délais peuvent être légèrement allongés.
              </p>
            </div>
  
            <p className="pt-4 border-t mt-6 text-center font-semibold">
              Merci de votre confiance — l’équipe LaBoutique
            </p>
          </div>
        </div>
      </main>
    );
  }