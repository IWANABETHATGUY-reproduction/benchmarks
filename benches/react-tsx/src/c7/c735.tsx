import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2206 } from '../c22/c2206';
import { Component2207 } from '../c22/c2207';
import { Component2208 } from '../c22/c2208';

interface Item735<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode735 { Compact, Expanded, Hidden }

export interface Component735Props extends BaseProps {
  label?: string;
  initialMode?: Mode735;
  children?: ReactNode;
}

function computeItems735(seed: number, size: number): Item735[] {
  const items: Item735[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 302) % 997 });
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

export function Component735({ id, depth, className, onSelect, label = 'Component 735', initialMode = Mode735.Compact }: Component735Props) {
  const [mode, setMode] = useState<Mode735>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems735(302, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode735.Compact ? Mode735.Expanded : Mode735.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode735.Hidden) return null;

  return (
    <section className={classNames('component-735', className, mode === Mode735.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode735.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2206 id={id + '-2206'} depth={depth + 1} onSelect={onSelect} />
        <Component2207 id={id + '-2207'} depth={depth + 1} onSelect={onSelect} />
        <Component2208 id={id + '-2208'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
