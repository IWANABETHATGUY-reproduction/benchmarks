import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component163 } from '../c1/c163';
import { Component164 } from '../c1/c164';
import { Component165 } from '../c1/c165';

interface Item54<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode54 { Compact, Expanded, Hidden }

export interface Component54Props extends BaseProps {
  label?: string;
  initialMode?: Mode54;
  children?: ReactNode;
}

function computeItems54(seed: number, size: number): Item54[] {
  const items: Item54[] = [];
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

export function Component54({ id, depth, className, onSelect, label = 'Component 54', initialMode = Mode54.Compact }: Component54Props) {
  const [mode, setMode] = useState<Mode54>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems54(302, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode54.Compact ? Mode54.Expanded : Mode54.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode54.Hidden) return null;

  return (
    <section className={classNames('component-54', className, mode === Mode54.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode54.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component163 id={id + '-163'} depth={depth + 1} onSelect={onSelect} />
        <Component164 id={id + '-164'} depth={depth + 1} onSelect={onSelect} />
        <Component165 id={id + '-165'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
