import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component37 } from './c37';
import { Component38 } from './c38';
import { Component39 } from './c39';

interface Item12<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode12 { Compact, Expanded, Hidden }

export interface Component12Props extends BaseProps {
  label?: string;
  initialMode?: Mode12;
  children?: ReactNode;
}

function computeItems12(seed: number, size: number): Item12[] {
  const items: Item12[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 138) % 997 });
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

export function Component12({ id, depth, className, onSelect, label = 'Component 12', initialMode = Mode12.Compact }: Component12Props) {
  const [mode, setMode] = useState<Mode12>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems12(138, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode12.Compact ? Mode12.Expanded : Mode12.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode12.Hidden) return null;

  return (
    <section className={classNames('component-12', className, mode === Mode12.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode12.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component37 id={id + '-37'} depth={depth + 1} onSelect={onSelect} />
        <Component38 id={id + '-38'} depth={depth + 1} onSelect={onSelect} />
        <Component39 id={id + '-39'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
