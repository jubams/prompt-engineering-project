import React from "react";

const ExtractedInfoSection = ({ data }) => {
  if (!data) return null;

  const interests = data.interests || data.key_interests || [];
  const personality = data.personality || data.personality_traits || [];
  const relationshipType =
    data.relationshipType || data.relationship_type || "Not specified";

  return (
    <div className="bg-dark-card rounded-xl p-6 border border-white/5 mb-4">
      <h3 className="text-lg font-semibold text-white mb-5 flex items-center">
        <i className="fa-solid fa-user-check text-primary mr-3"></i>
        Extracted Information
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 className="text-sm font-medium text-gray-400 mb-3 uppercase tracking-wide">
            Interests
          </h4>
          <div className="flex flex-wrap gap-2">
            {Array.isArray(interests) ? (
              interests.map((interest, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 bg-primary/10 text-primary-hover border border-primary/20 rounded-lg text-sm font-medium"
                >
                  {interest}
                </span>
              ))
            ) : (
              <span className="text-gray-500 text-sm">
                No interests extracted
              </span>
            )}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-medium text-gray-400 mb-3 uppercase tracking-wide">
            Personality
          </h4>
          <div className="flex flex-wrap gap-2">
            {Array.isArray(personality) ? (
              personality.map((trait, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 bg-secondary/10 text-secondary border border-secondary/20 rounded-lg text-sm font-medium"
                >
                  {trait}
                </span>
              ))
            ) : (
              <span className="text-gray-500 text-sm">
                No personality traits extracted
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="mt-6 pt-6 border-t border-white/5">
        <h4 className="text-sm font-medium text-gray-400 mb-3 uppercase tracking-wide">
          Relationship Type
        </h4>
        <span className="px-3 py-1.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-lg text-sm font-medium inline-block">
          {relationshipType}
        </span>
      </div>
    </div>
  );
};

const GiftRecommendationSection = ({ recommendations }) => {
  if (!recommendations) return null;

  let gifts = [];
  if (typeof recommendations === "string") {
    gifts = recommendations
      .split("\n")
      .filter((line) => line.trim())
      .map((line, idx) => ({
        title: `Gift Idea ${idx + 1}`,
        description: line.replace(/^\d+\.\s*/, "").replace(/\*\*/g, ""),
        reason: "",
      }));
  } else if (Array.isArray(recommendations)) {
    gifts = recommendations;
  }

  return (
    <div className="bg-dark-card rounded-xl p-6 border border-white/5 mb-4">
      <h3 className="text-lg font-semibold text-white mb-5 flex items-center">
        <i className="fa-solid fa-gift text-secondary mr-3"></i>
        Gift Recommendations
      </h3>
      {typeof recommendations === "string" ? (
        <div className="prose prose-invert max-w-none">
          <div className="whitespace-pre-wrap text-gray-300">
            {recommendations}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {gifts.map((gift, idx) => (
            <div
              key={idx}
              className="bg-dark-bg/50 border border-white/5 rounded-xl p-5 hover:border-white/10 transition-colors"
            >
              <h4 className="font-semibold text-white mb-2">{gift.title}</h4>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {gift.description}
              </p>
              {gift.reason && (
                <div className="text-xs text-primary font-medium flex items-start">
                  <i className="fa-solid fa-lightbulb mr-2 mt-0.5"></i>
                  <span>{gift.reason}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const MessageSection = ({ message }) => {
  if (!message) return null;

  return (
    <div className="bg-dark-card rounded-xl p-6 border border-white/5 mb-4">
      <h3 className="text-lg font-semibold text-white mb-5 flex items-center">
        <i className="fa-solid fa-envelope text-purple-500 mr-3"></i>
        Personalized Message
      </h3>
      <div className="bg-dark-bg/50 rounded-xl p-5 border-l-4 border-primary relative overflow-hidden">
        <i className="fa-solid fa-quote-left absolute top-4 left-4 text-white/5 text-4xl"></i>
        <p className="text-gray-300 leading-relaxed italic relative z-10 pl-2">
          "{message}"
        </p>
      </div>
    </div>
  );
};

const AIResponse = ({ response }) => {
  if (!response) return null;

  return (
    <div className="mt-2 mb-8 space-y-4">
      <ExtractedInfoSection data={response.extractedInfo} />
      <GiftRecommendationSection recommendations={response.recommendations} />
      <MessageSection message={response.personalizedMessage} />
    </div>
  );
};

export default AIResponse;
