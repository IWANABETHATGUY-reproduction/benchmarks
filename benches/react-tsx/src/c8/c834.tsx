import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2503 } from '../c25/c2503';
import { Component2504 } from '../c25/c2504';
import { Component2505 } from '../c25/c2505';

interface Item834<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode834 { Compact, Expanded, Hidden }

export interface Component834Props extends BaseProps {
  label?: string;
  initialMode?: Mode834;
  children?: ReactNode;
}

function computeItems834(seed: number, size: number): Item834[] {
  const items: Item834[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 651) % 997 });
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

export function Component834({ id, depth, className, onSelect, label = 'Component 834', initialMode = Mode834.Compact }: Component834Props) {
  const [mode, setMode] = useState<Mode834>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems834(651, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode834.Compact ? Mode834.Expanded : Mode834.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode834.Hidden) return null;

  return (
    <section className={classNames('component-834', className, mode === Mode834.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode834.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2503 id={id + '-2503'} depth={depth + 1} onSelect={onSelect} />
        <Component2504 id={id + '-2504'} depth={depth + 1} onSelect={onSelect} />
        <Component2505 id={id + '-2505'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
