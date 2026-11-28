import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component229 } from '../c2/c229';
import { Component230 } from '../c2/c230';
import { Component231 } from '../c2/c231';

interface Item76<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode76 { Compact, Expanded, Hidden }

export interface Component76Props extends BaseProps {
  label?: string;
  initialMode?: Mode76;
  children?: ReactNode;
}

function computeItems76(seed: number, size: number): Item76[] {
  const items: Item76[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 388) % 997 });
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

export function Component76({ id, depth, className, onSelect, label = 'Component 76', initialMode = Mode76.Compact }: Component76Props) {
  const [mode, setMode] = useState<Mode76>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems76(388, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode76.Compact ? Mode76.Expanded : Mode76.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode76.Hidden) return null;

  return (
    <section className={classNames('component-76', className, mode === Mode76.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode76.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component229 id={id + '-229'} depth={depth + 1} onSelect={onSelect} />
        <Component230 id={id + '-230'} depth={depth + 1} onSelect={onSelect} />
        <Component231 id={id + '-231'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
