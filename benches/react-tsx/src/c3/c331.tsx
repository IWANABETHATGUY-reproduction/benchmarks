import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component994 } from '../c9/c994';
import { Component995 } from '../c9/c995';
import { Component996 } from '../c9/c996';

interface Item331<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode331 { Compact, Expanded, Hidden }

export interface Component331Props extends BaseProps {
  label?: string;
  initialMode?: Mode331;
  children?: ReactNode;
}

function computeItems331(seed: number, size: number): Item331[] {
  const items: Item331[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 794) % 997 });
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

export function Component331({ id, depth, className, onSelect, label = 'Component 331', initialMode = Mode331.Compact }: Component331Props) {
  const [mode, setMode] = useState<Mode331>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems331(794, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode331.Compact ? Mode331.Expanded : Mode331.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode331.Hidden) return null;

  return (
    <section className={classNames('component-331', className, mode === Mode331.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode331.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component994 id={id + '-994'} depth={depth + 1} onSelect={onSelect} />
        <Component995 id={id + '-995'} depth={depth + 1} onSelect={onSelect} />
        <Component996 id={id + '-996'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
