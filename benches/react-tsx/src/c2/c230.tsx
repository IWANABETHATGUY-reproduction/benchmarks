import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component691 } from '../c6/c691';
import { Component692 } from '../c6/c692';
import { Component693 } from '../c6/c693';

interface Item230<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode230 { Compact, Expanded, Hidden }

export interface Component230Props extends BaseProps {
  label?: string;
  initialMode?: Mode230;
  children?: ReactNode;
}

function computeItems230(seed: number, size: number): Item230[] {
  const items: Item230[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 867) % 997 });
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

export function Component230({ id, depth, className, onSelect, label = 'Component 230', initialMode = Mode230.Compact }: Component230Props) {
  const [mode, setMode] = useState<Mode230>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems230(867, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode230.Compact ? Mode230.Expanded : Mode230.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode230.Hidden) return null;

  return (
    <section className={classNames('component-230', className, mode === Mode230.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode230.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component691 id={id + '-691'} depth={depth + 1} onSelect={onSelect} />
        <Component692 id={id + '-692'} depth={depth + 1} onSelect={onSelect} />
        <Component693 id={id + '-693'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
