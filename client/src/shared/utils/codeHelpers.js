export const getLanguageExtension = (language) => {
    const extensions = {
        javascript: 'js',
        python: 'py',
        cpp: 'cpp',
        java: 'java',
        typescript: 'ts'
    };
    return extensions[language] || 'txt';
};


export const getBoilerplate = (language) => {
  const templates = {
    javascript: '// Write your solution here\n\nfunction solution() {\n  \n}\n',
    python: '# Write your solution here\n\ndef solution():\n    pass\n',
    cpp: '// Write your solution here\n\n#include <iostream>\nusing namespace std;\n\nint main() {\n    \n    return 0;\n}\n',
    java: '// Write your solution here\n\npublic class Solution {\n    public static void main(String[] args) {\n        \n    }\n}\n'
  };
  return templates[language] || '// Start coding...';
};