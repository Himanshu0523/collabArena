// services/problem-service/seed.js
const mongoose = require('mongoose');
const Problem = require('./models/Problem');

const seedProblems = [
  {
    title: 'Two Sum',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.',
    difficulty: 'easy',
    category: 'Arrays',
    tags: ['array', 'hash-table'],
    points: 100,
    constraints: [
      '2 ≤ nums.length ≤ 10⁴',
      '-10⁹ ≤ nums[i] ≤ 10⁹',
      '-10⁹ ≤ target ≤ 10⁹',
      'Only one valid answer exists'
    ],
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]'
      },
      {
        input: 'nums = [3,3], target = 6',
        output: '[0,1]'
      }
    ],
    testCases: [
      { input: '[2,7,11,15]\n9', output: '[0,1]', isHidden: false },
      { input: '[3,2,4]\n6', output: '[1,2]', isHidden: false },
      { input: '[3,3]\n6', output: '[0,1]', isHidden: true },
      { input: '[1,2,3,4,5]\n9', output: '[3,4]', isHidden: true }
    ],
    boilerplate: {
      javascript: '/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[]}\n */\nfunction twoSum(nums, target) {\n    // Write your solution here\n}',
      python: 'class Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        # Write your solution here\n        pass'
    }
  },
  {
    title: 'Valid Parentheses',
    description: 'Given a string s containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.',
    difficulty: 'easy',
    category: 'Stack',
    tags: ['string', 'stack'],
    points: 100,
    constraints: [
      '1 ≤ s.length ≤ 10⁴',
      's consists of parentheses only \'()[]{}\''
    ],
    examples: [
      {
        input: 's = "()"',
        output: 'true'
      },
      {
        input: 's = "()[]{}"',
        output: 'true'
      },
      {
        input: 's = "(]"',
        output: 'false'
      }
    ],
    testCases: [
      { input: '"()"', output: 'true', isHidden: false },
      { input: '"()[]{}"', output: 'true', isHidden: false },
      { input: '"(]"', output: 'false', isHidden: false },
      { input: '"([)]"', output: 'false', isHidden: true },
      { input: '"{[]}"', output: 'true', isHidden: true }
    ],
    boilerplate: {
      javascript: '/**\n * @param {string} s\n * @return {boolean}\n */\nfunction isValid(s) {\n    // Write your solution here\n}',
      python: 'class Solution:\n    def isValid(self, s: str) -> bool:\n        # Write your solution here\n        pass'
    }
  },
  {
    title: 'Merge Two Sorted Lists',
    description: 'You are given the heads of two sorted linked lists list1 and list2.\n\nMerge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.\n\nReturn the head of the merged linked list.',
    difficulty: 'easy',
    category: 'Linked List',
    tags: ['linked-list', 'recursion'],
    points: 150,
    constraints: [
      'The number of nodes in both lists is in the range [0, 50]',
      '-100 ≤ Node.val ≤ 100',
      'Both list1 and list2 are sorted in non-decreasing order'
    ],
    examples: [
      {
        input: 'list1 = [1,2,4], list2 = [1,3,4]',
        output: '[1,1,2,3,4,4]'
      },
      {
        input: 'list1 = [], list2 = []',
        output: '[]'
      },
      {
        input: 'list1 = [], list2 = [0]',
        output: '[0]'
      }
    ],
    testCases: [
      { input: '[1,2,4]\n[1,3,4]', output: '[1,1,2,3,4,4]', isHidden: false },
      { input: '[]\n[]', output: '[]', isHidden: false },
      { input: '[]\n[0]', output: '[0]', isHidden: true },
      { input: '[5]\n[1,2,4]', output: '[1,2,4,5]', isHidden: true }
    ],
    boilerplate: {
      javascript: '/**\n * @param {ListNode} list1\n * @param {ListNode} list2\n * @return {ListNode}\n */\nfunction mergeTwoLists(list1, list2) {\n    // Write your solution here\n}',
      python: 'class Solution:\n    def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:\n        # Write your solution here\n        pass'
    }
  }
];

// Run seeder
mongoose.connect('mongodb://localhost:27017/codecollab-problems')
  .then(async () => {
    await Problem.deleteMany({});
    await Problem.insertMany(seedProblems);
    console.log('Problems seeded successfully');
    process.exit(0);
  })
  .catch(err => {
    console.error('Seed error:', err);
    process.exit(1);
  });