import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2242 } from '../c22/c2242';
import { Component2243 } from '../c22/c2243';
import { Component2244 } from '../c22/c2244';

interface Item747<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode747 { Compact, Expanded, Hidden }

export interface Component747Props extends BaseProps {
  label?: string;
  initialMode?: Mode747;
  children?: ReactNode;
}

function computeItems747(seed: number, size: number): Item747[] {
  const items: Item747[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 951) % 997 });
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

export function Component747({ id, depth, className, onSelect, label = 'Component 747', initialMode = Mode747.Compact }: Component747Props) {
  const [mode, setMode] = useState<Mode747>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems747(951, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode747.Compact ? Mode747.Expanded : Mode747.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode747.Hidden) return null;

  return (
    <section className={classNames('component-747', className, mode === Mode747.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode747.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2242 id={id + '-2242'} depth={depth + 1} onSelect={onSelect} />
        <Component2243 id={id + '-2243'} depth={depth + 1} onSelect={onSelect} />
        <Component2244 id={id + '-2244'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
