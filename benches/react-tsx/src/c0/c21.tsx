import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component64 } from './c64';
import { Component65 } from './c65';
import { Component66 } from './c66';

interface Item21<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode21 { Compact, Expanded, Hidden }

export interface Component21Props extends BaseProps {
  label?: string;
  initialMode?: Mode21;
  children?: ReactNode;
}

function computeItems21(seed: number, size: number): Item21[] {
  const items: Item21[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 190) % 997 });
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

export function Component21({ id, depth, className, onSelect, label = 'Component 21', initialMode = Mode21.Compact }: Component21Props) {
  const [mode, setMode] = useState<Mode21>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems21(190, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode21.Compact ? Mode21.Expanded : Mode21.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode21.Hidden) return null;

  return (
    <section className={classNames('component-21', className, mode === Mode21.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode21.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component64 id={id + '-64'} depth={depth + 1} onSelect={onSelect} />
        <Component65 id={id + '-65'} depth={depth + 1} onSelect={onSelect} />
        <Component66 id={id + '-66'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
