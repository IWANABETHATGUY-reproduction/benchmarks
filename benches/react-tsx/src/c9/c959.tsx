import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2878 } from '../c28/c2878';
import { Component2879 } from '../c28/c2879';
import { Component2880 } from '../c28/c2880';

interface Item959<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode959 { Compact, Expanded, Hidden }

export interface Component959Props extends BaseProps {
  label?: string;
  initialMode?: Mode959;
  children?: ReactNode;
}

function computeItems959(seed: number, size: number): Item959[] {
  const items: Item959[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 834) % 997 });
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

export function Component959({ id, depth, className, onSelect, label = 'Component 959', initialMode = Mode959.Compact }: Component959Props) {
  const [mode, setMode] = useState<Mode959>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems959(834, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode959.Compact ? Mode959.Expanded : Mode959.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode959.Hidden) return null;

  return (
    <section className={classNames('component-959', className, mode === Mode959.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode959.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2878 id={id + '-2878'} depth={depth + 1} onSelect={onSelect} />
        <Component2879 id={id + '-2879'} depth={depth + 1} onSelect={onSelect} />
        <Component2880 id={id + '-2880'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
