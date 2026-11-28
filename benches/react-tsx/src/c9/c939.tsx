import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2818 } from '../c28/c2818';
import { Component2819 } from '../c28/c2819';
import { Component2820 } from '../c28/c2820';

interface Item939<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode939 { Compact, Expanded, Hidden }

export interface Component939Props extends BaseProps {
  label?: string;
  initialMode?: Mode939;
  children?: ReactNode;
}

function computeItems939(seed: number, size: number): Item939[] {
  const items: Item939[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 191) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component939({ id, depth, className, onSelect, label = 'Component 939', initialMode = Mode939.Compact }: Component939Props) {
  const [mode, setMode] = useState<Mode939>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems939(191, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode939.Compact ? Mode939.Expanded : Mode939.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode939.Hidden) return null;

  return (
    <section className={classNames('component-939', className, mode === Mode939.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode939.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2818 id={id + '-2818'} depth={depth + 1} onSelect={onSelect} />
        <Component2819 id={id + '-2819'} depth={depth + 1} onSelect={onSelect} />
        <Component2820 id={id + '-2820'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
