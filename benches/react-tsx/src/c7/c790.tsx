import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2371 } from '../c23/c2371';
import { Component2372 } from '../c23/c2372';
import { Component2373 } from '../c23/c2373';

interface Item790<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode790 { Compact, Expanded, Hidden }

export interface Component790Props extends BaseProps {
  label?: string;
  initialMode?: Mode790;
  children?: ReactNode;
}

function computeItems790(seed: number, size: number): Item790[] {
  const items: Item790[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 674) % 997 });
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

export function Component790({ id, depth, className, onSelect, label = 'Component 790', initialMode = Mode790.Compact }: Component790Props) {
  const [mode, setMode] = useState<Mode790>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems790(674, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode790.Compact ? Mode790.Expanded : Mode790.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode790.Hidden) return null;

  return (
    <section className={classNames('component-790', className, mode === Mode790.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode790.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2371 id={id + '-2371'} depth={depth + 1} onSelect={onSelect} />
        <Component2372 id={id + '-2372'} depth={depth + 1} onSelect={onSelect} />
        <Component2373 id={id + '-2373'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
