import React from "react";
import { teamData } from "../../data/teamData";

const Team = () => (
  <section id="team" className="py-16 md:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">Our Swachh Yodhas</h2>
      <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
        Meet our dedicated team driving change across communities
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {teamData.map((person) => {
          const Icon = person.icon;
          return (
            <div className="text-center group" key={person.id}>
              <div className={`w-32 h-32 bg-gradient-to-br ${person.gradient} rounded-full mx-auto mb-4 flex items-center justify-center`}>
                <Icon className="text-white text-5xl"/>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{person.name}</h3>
              <p className="text-primary-600 font-medium mb-2">{person.role}</p>
              <p className="text-gray-600 text-sm">{person.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default Team;
