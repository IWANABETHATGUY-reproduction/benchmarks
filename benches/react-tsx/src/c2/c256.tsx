import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component769 } from '../c7/c769';
import { Component770 } from '../c7/c770';
import { Component771 } from '../c7/c771';

interface Item256<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode256 { Compact, Expanded, Hidden }

export interface Component256Props extends BaseProps {
  label?: string;
  initialMode?: Mode256;
  children?: ReactNode;
}

function computeItems256(seed: number, size: number): Item256[] {
  const items: Item256[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 702) % 997 });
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

export function Component256({ id, depth, className, onSelect, label = 'Component 256', initialMode = Mode256.Compact }: Component256Props) {
  const [mode, setMode] = useState<Mode256>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems256(702, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode256.Compact ? Mode256.Expanded : Mode256.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode256.Hidden) return null;

  return (
    <section className={classNames('component-256', className, mode === Mode256.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode256.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component769 id={id + '-769'} depth={depth + 1} onSelect={onSelect} />
        <Component770 id={id + '-770'} depth={depth + 1} onSelect={onSelect} />
        <Component771 id={id + '-771'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
