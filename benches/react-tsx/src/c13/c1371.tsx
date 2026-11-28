import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4114 } from '../c41/c4114';
import { Component4115 } from '../c41/c4115';
import { Component4116 } from '../c41/c4116';

interface Item1371<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1371 { Compact, Expanded, Hidden }

export interface Component1371Props extends BaseProps {
  label?: string;
  initialMode?: Mode1371;
  children?: ReactNode;
}

function computeItems1371(seed: number, size: number): Item1371[] {
  const items: Item1371[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 81) % 997 });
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

export function Component1371({ id, depth, className, onSelect, label = 'Component 1371', initialMode = Mode1371.Compact }: Component1371Props) {
  const [mode, setMode] = useState<Mode1371>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1371(81, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1371.Compact ? Mode1371.Expanded : Mode1371.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1371.Hidden) return null;

  return (
    <section className={classNames('component-1371', className, mode === Mode1371.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1371.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4114 id={id + '-4114'} depth={depth + 1} onSelect={onSelect} />
        <Component4115 id={id + '-4115'} depth={depth + 1} onSelect={onSelect} />
        <Component4116 id={id + '-4116'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
